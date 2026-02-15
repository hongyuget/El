// ============================================================
// combat.js - 물리/마법 데미지 계산 엔진
// ============================================================
// 전투 로직: 공격, 방어, 회피, 크리티컬, 어빌리티 성장 등
// ============================================================

const gameData = require('../data');

// --- 물리 데미지 계산 ---
function calculatePhysicalDamage(attacker, defender) {
  const weapon = attacker.equipment ? attacker.equipment.weapon : null;
  const weaponData = weapon ? gameData.ALL_ITEMS[weapon] : null;

  let baseDamage = attacker.str;
  if (weaponData) {
    baseDamage += weaponData.damage || 0;
    // 그레이드 보너스
    const abilityType = weaponData.abilityType;
    if (abilityType && attacker.abilities && attacker.abilities[abilityType]) {
      const ab = attacker.abilities[abilityType];
      const gradeBonus = (ab.grade || 0) * gameData.GRADE_SYSTEM.bonusDamagePerGrade;
      baseDamage += gradeBonus;
      // 어빌리티 레벨 보너스
      const abilityData = gameData.ALL_ABILITIES[abilityType];
      if (abilityData && abilityData.effectPerLevel && abilityData.effectPerLevel.physicalDamage) {
        baseDamage += Math.floor(ab.level * abilityData.effectPerLevel.physicalDamage);
      }
    }
  }

  // 방어력 적용
  const defense = defender.ac || 0;
  let finalDamage = Math.max(gameData.COMBAT_BALANCE.minDamage, baseDamage - defense);

  // 데미지 변동 (±15%)
  const variation = 0.85 + Math.random() * 0.3;
  finalDamage = Math.floor(finalDamage * variation);

  return Math.max(1, finalDamage);
}

// --- 마법 데미지 계산 ---
function calculateMagicDamage(caster, target, spellId) {
  const spell = gameData.SPELLS[spellId];
  if (!spell) return 0;

  const spellLevel = (caster.spells && caster.spells[spellId]) ? caster.spells[spellId].level : 1;
  let baseDamage = spell.baseDamage + (spell.damagePerLevel * spellLevel);

  // INT 보너스
  baseDamage += caster.int;

  // 지팡이 보너스
  const weapon = caster.equipment ? caster.equipment.weapon : null;
  const weaponData = weapon ? gameData.ALL_ITEMS[weapon] : null;
  if (weaponData && weaponData.magicDamage) {
    baseDamage += weaponData.magicDamage;
  }

  // 마법방어력 적용
  const magicDefense = target.mr || 0;
  let finalDamage = Math.max(1, baseDamage - magicDefense);

  // 변동
  const variation = 0.9 + Math.random() * 0.2;
  finalDamage = Math.floor(finalDamage * variation);

  return Math.max(1, finalDamage);
}

// --- 회피 판정 ---
function checkEvasion(attacker, defender) {
  const evasionRate = gameData.STAT_FORMULAS.evasionRate(defender.agi || 0);
  return Math.random() * 100 < evasionRate;
}

// --- 크리티컬 판정 ---
function checkCritical(attacker) {
  let critRate = gameData.COMBAT_BALANCE.baseCritRate;
  // 단검 숙련도에 의한 크리티컬 보너스
  if (attacker.abilities) {
    for (const abId in attacker.abilities) {
      const abilityData = gameData.ALL_ABILITIES[abId];
      if (abilityData && abilityData.effectPerLevel && abilityData.effectPerLevel.critRate) {
        critRate += attacker.abilities[abId].level * abilityData.effectPerLevel.critRate;
      }
    }
  }
  return Math.random() * 100 < critRate;
}

// --- 전투 1턴 실행 (플레이어 → 몬스터) ---
function executeCombatTurn(player, monster) {
  const log = [];

  // 플레이어 공격
  if (checkEvasion(player, monster)) {
    log.push({ type: 'miss', actor: 'player', message: `${monster.name}이(가) 공격을 회피했습니다!` });
  } else {
    let damage = calculatePhysicalDamage(player, monster);
    const isCrit = checkCritical(player);
    if (isCrit) {
      damage = Math.floor(damage * gameData.COMBAT_BALANCE.baseCritMultiplier);
      log.push({ type: 'crit', actor: 'player', damage: damage, message: `[치명타!] ${monster.name}에게 ${damage}의 데미지!` });
    } else {
      log.push({ type: 'hit', actor: 'player', damage: damage, message: `${monster.name}에게 ${damage}의 데미지!` });
    }
    monster.currentHp = (monster.currentHp || monster.hp) - damage;

    // HP 최대치 상승 확률
    if (player.equipment && player.equipment.weapon) {
      if (Math.random() * 100 < gameData.COMBAT_BALANCE.hpUpChanceOnAttack) {
        player.maxHp += 1;
        player.hp = Math.min(player.hp + 1, player.maxHp);
        log.push({ type: 'stat', message: '최대 HP가 1 상승했습니다!' });
      }
    }
  }

  // 몬스터 사망 체크
  if ((monster.currentHp || monster.hp) <= 0) {
    log.push({ type: 'kill', message: `${monster.name}을(를) 처치했습니다!` });
    return { log, monsterDead: true, expGained: monster.exp, goldGained: monster.gold };
  }

  // 몬스터 반격
  if (checkEvasion(monster, player)) {
    log.push({ type: 'evade', actor: 'monster', message: `${monster.name}의 공격을 회피했습니다!` });
  } else {
    let monsterDamage = Math.max(1, (monster.str || 5) - player.ac);
    const variation = 0.85 + Math.random() * 0.3;
    monsterDamage = Math.floor(monsterDamage * variation);
    monsterDamage = Math.max(1, monsterDamage);

    player.hp -= monsterDamage;
    log.push({ type: 'hit', actor: 'monster', damage: monsterDamage, message: `${monster.name}의 반격! ${monsterDamage}의 데미지!` });

    // 플레이어 사망 체크
    if (player.hp <= 0) {
      player.hp = 0;
      log.push({ type: 'death', message: '전투 불능! 마을로 이동합니다...' });
      return { log, playerDead: true };
    }
  }

  return { log, monsterDead: false, playerDead: false };
}

// --- 어빌리티 경험치(카운트) 획득 ---
function gainAbilityCount(player, abilityId, counts) {
  if (!player.abilities[abilityId]) {
    player.abilities[abilityId] = { level: 0, count: 0, grade: 0 };
  }

  const ab = player.abilities[abilityId];
  ab.count += counts;

  // 카운트 → 레벨 변환
  const gradeMultiplier = Math.pow(gameData.GRADE_SYSTEM.multiplierPerGrade, ab.grade);
  const currentWholeLevel = Math.floor(ab.level);

  // 현재 구간의 필요 카운트 찾기
  let countNeeded = 5;
  for (const bracket of gameData.ABILITY_COUNT_TABLE) {
    if (currentWholeLevel >= bracket.minLevel && currentWholeLevel < bracket.maxLevel) {
      countNeeded = Math.ceil(bracket.countPer001 * gradeMultiplier);
      break;
    }
  }

  // 카운트가 충분하면 레벨 올리기
  const messages = [];
  while (ab.count >= countNeeded && ab.level < 100) {
    ab.count -= countNeeded;
    ab.level = Math.round((ab.level + 0.01) * 100) / 100;

    // 직업 포인트 계산 (2.00 당 1포인트)
    const newTotalGain = (player.totalAbilityGain || 0) + 0.01;
    player.totalAbilityGain = Math.round(newTotalGain * 100) / 100;
    const newJobPoints = Math.floor(player.totalAbilityGain / gameData.JOB_POINT_SYSTEM.abilityPerPoint);
    if (newJobPoints > player.jobPoints && player.jobPoints < gameData.JOB_POINT_SYSTEM.maxPoints) {
      player.jobPoints = Math.min(newJobPoints, gameData.JOB_POINT_SYSTEM.maxPoints);
      messages.push(`직업 포인트 획득! (${player.jobPoints}P)`);
    }

    // 다음 구간 카운트 재계산
    const newLevel = Math.floor(ab.level);
    for (const bracket of gameData.ABILITY_COUNT_TABLE) {
      if (newLevel >= bracket.minLevel && newLevel < bracket.maxLevel) {
        countNeeded = Math.ceil(bracket.countPer001 * gradeMultiplier);
        break;
      }
    }
  }

  // 100.00 도달 시 그레이드 업 가능
  if (ab.level >= 100) {
    ab.level = 100;
    messages.push(`${abilityId} 어빌리티가 100에 도달했습니다! 환생 가능!`);
  }

  return messages;
}

// --- 드롭 아이템 결정 ---
function calculateDrops(monster) {
  const drops = [];
  if (!monster.drops) return drops;

  for (const drop of monster.drops) {
    if (Math.random() * 100 < drop.chance) {
      const quantity = drop.min + Math.floor(Math.random() * (drop.max - drop.min + 1));
      drops.push({ itemId: drop.itemId, quantity: quantity });
    }
  }
  return drops;
}

module.exports = {
  calculatePhysicalDamage,
  calculateMagicDamage,
  checkEvasion,
  checkCritical,
  executeCombatTurn,
  gainAbilityCount,
  calculateDrops,
};
