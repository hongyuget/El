// ============================================================
// player.js - 캐릭터 생성, 스탯 관리, 레벨업, 세이브/로드
// ============================================================

const fs = require('fs');
const path = require('path');
const gameData = require('../data');

const SAVE_DIR = path.join(__dirname, '..', 'database');
const SAVE_FILE = path.join(SAVE_DIR, 'players.json');

// --- 플레이어 세이브 데이터 로드 ---
function loadAllPlayers() {
  try {
    const raw = fs.readFileSync(SAVE_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch (e) {
    return {};
  }
}

// --- 플레이어 세이브 데이터 저장 ---
function saveAllPlayers(players) {
  fs.writeFileSync(SAVE_FILE, JSON.stringify(players, null, 2), 'utf-8');
}

// --- 새 캐릭터 생성 ---
function createNewPlayer(username) {
  const initial = gameData.INITIAL_STATS;
  const player = {
    username: username,
    job: 'beginner',
    level: initial.level,
    hp: initial.hp,
    maxHp: initial.maxHp,
    mp: initial.mp,
    maxMp: initial.maxMp,
    str: initial.str,
    agi: initial.agi,
    vit: initial.vit,
    int: initial.int,
    ac: initial.ac,
    mr: initial.mr,
    hpRegenSpeed: initial.hpRegenSpeed,
    hpRegenAmount: initial.hpRegenAmount,
    mpRegenSpeed: initial.mpRegenSpeed,
    mpRegenAmount: initial.mpRegenAmount,
    gold: initial.gold,
    exp: initial.exp,

    // 장비 슬롯
    equipment: {
      helmet: null,
      body: null,
      gloves: null,
      boots: null,
      weapon: null,
      shield: null,
      ring: null,
      necklace: null,
    },

    // 인벤토리 (아이템 배열)
    inventory: [
      { itemId: 'smallHpPotion', quantity: 5 },
      { itemId: 'smallMpPotion', quantity: 3 },
    ],

    // 어빌리티 (id → { level, count, grade })
    abilities: {},

    // 스펠 (id → { level })
    spells: {},

    // 직업 포인트
    jobPoints: 0,
    totalAbilityGain: 0,

    // 위치
    currentArea: null,
    position: null,

    // 전투 상태
    inCombat: false,
    combatTarget: null,

    // 길드
    guild: null,

    // 통계
    stats: {
      monstersKilled: 0,
      totalDamageDealt: 0,
      totalGoldEarned: 0,
      playTime: 0,
    },

    createdAt: Date.now(),
    lastLogin: Date.now(),
  };

  return player;
}

// --- 플레이어 데이터 로드 (없으면 새로 생성) ---
function loadPlayer(username) {
  const players = loadAllPlayers();
  if (!players[username]) {
    players[username] = createNewPlayer(username);
    saveAllPlayers(players);
  }
  players[username].lastLogin = Date.now();
  return players[username];
}

// --- 플레이어 데이터 저장 ---
function savePlayer(player) {
  const players = loadAllPlayers();
  players[player.username] = player;
  saveAllPlayers(players);
}

// --- 종합 레벨 계산 (모든 어빌리티 레벨의 합) ---
function calculateLevel(player) {
  let totalLevel = 0;
  for (const abilityId in player.abilities) {
    const ab = player.abilities[abilityId];
    totalLevel += Math.floor(ab.level) + (ab.grade || 0) * 100;
  }
  player.level = totalLevel;
  return totalLevel;
}

// --- 파생 스탯 재계산 ---
function recalculateStats(player) {
  const formulas = gameData.STAT_FORMULAS;

  // 기본 스탯으로 시작
  let totalStr = player.str;
  let totalAgi = player.agi;
  let totalVit = player.vit;
  let totalInt = player.int;
  let totalAc = 0;
  let totalMr = 0;

  // 장비 보너스 적용
  for (const slot in player.equipment) {
    const itemId = player.equipment[slot];
    if (!itemId) continue;
    const item = gameData.ALL_ITEMS[itemId];
    if (!item) continue;

    if (item.ac) totalAc += item.ac;
    if (item.mr) totalMr += item.mr;
    if (item.bonusStat) {
      if (item.bonusStat.str) totalStr += item.bonusStat.str;
      if (item.bonusStat.agi) totalAgi += item.bonusStat.agi;
      if (item.bonusStat.vit) totalVit += item.bonusStat.vit;
      if (item.bonusStat.int) totalInt += item.bonusStat.int;
      if (item.bonusStat.ac) totalAc += item.bonusStat.ac;
      if (item.bonusStat.mr) totalMr += item.bonusStat.mr;
    }
  }

  player.ac = totalAc;
  player.mr = totalMr;
  player.maxMp = formulas.maxMp(totalInt, player.level);
  player.hpRegenSpeed = formulas.hpRegenSpeed(totalVit);
  player.hpRegenAmount = formulas.hpRegenAmount(totalVit);

  if (player.hp > player.maxHp) player.hp = player.maxHp;
  if (player.mp > player.maxMp) player.mp = player.maxMp;

  calculateLevel(player);

  return player;
}

// --- 아이템 장착 ---
function equipItem(player, inventoryIndex) {
  const invItem = player.inventory[inventoryIndex];
  if (!invItem) return { success: false, message: '아이템이 없습니다.' };

  const item = gameData.ALL_ITEMS[invItem.itemId];
  if (!item) return { success: false, message: '아이템 데이터를 찾을 수 없습니다.' };

  let slot = null;
  if (item.type === 'weapon') slot = 'weapon';
  else if (item.type === 'armor') slot = item.subType;
  else if (item.type === 'accessory') slot = item.subType;
  else return { success: false, message: '장착할 수 없는 아이템입니다.' };

  // 기존 장비가 있으면 인벤토리로 돌려보내기
  const currentEquip = player.equipment[slot];
  if (currentEquip) {
    addItemToInventory(player, currentEquip, 1);
  }

  // 새 장비 장착
  player.equipment[slot] = invItem.itemId;

  // 인벤토리에서 제거
  if (invItem.quantity > 1) {
    player.inventory[inventoryIndex].quantity -= 1;
  } else {
    player.inventory.splice(inventoryIndex, 1);
  }

  recalculateStats(player);
  return { success: true, message: `${item.name}을(를) 장착했습니다.` };
}

// --- 장비 해제 ---
function unequipItem(player, slot) {
  const itemId = player.equipment[slot];
  if (!itemId) return { success: false, message: '해당 슬롯에 장비가 없습니다.' };

  const item = gameData.ALL_ITEMS[itemId];
  addItemToInventory(player, itemId, 1);
  player.equipment[slot] = null;

  recalculateStats(player);
  return { success: true, message: `${item.name}을(를) 해제했습니다.` };
}

// --- 인벤토리에 아이템 추가 ---
function addItemToInventory(player, itemId, quantity) {
  const item = gameData.ALL_ITEMS[itemId];
  if (!item) return false;

  if (item.stackable) {
    const existing = player.inventory.find(i => i.itemId === itemId);
    if (existing) {
      existing.quantity += quantity;
      return true;
    }
  }

  player.inventory.push({ itemId: itemId, quantity: quantity });
  return true;
}

// --- 인벤토리에서 아이템 제거 ---
function removeItemFromInventory(player, itemId, quantity) {
  const index = player.inventory.findIndex(i => i.itemId === itemId);
  if (index === -1) return false;

  if (player.inventory[index].quantity > quantity) {
    player.inventory[index].quantity -= quantity;
  } else {
    player.inventory.splice(index, 1);
  }
  return true;
}

// --- 아이템 사용 (소모품) ---
function useItem(player, inventoryIndex) {
  const invItem = player.inventory[inventoryIndex];
  if (!invItem) return { success: false, message: '아이템이 없습니다.' };

  const item = gameData.ALL_ITEMS[invItem.itemId];
  if (!item) return { success: false, message: '아이템 데이터를 찾을 수 없습니다.' };
  if (!item.effect) return { success: false, message: '사용할 수 없는 아이템입니다.' };

  let message = '';

  if (item.effect.type === 'healHp') {
    const healAmount = Math.min(item.effect.value, player.maxHp - player.hp);
    player.hp += healAmount;
    message = `HP가 ${healAmount} 회복되었습니다. (${player.hp}/${player.maxHp})`;
  } else if (item.effect.type === 'healMp') {
    const healAmount = Math.min(item.effect.value, player.maxMp - player.mp);
    player.mp += healAmount;
    message = `MP가 ${healAmount} 회복되었습니다. (${player.mp}/${player.maxMp})`;
  }

  // 수량 차감
  if (invItem.quantity > 1) {
    player.inventory[inventoryIndex].quantity -= 1;
  } else {
    player.inventory.splice(inventoryIndex, 1);
  }

  return { success: true, message: message };
}

// --- HP/MP 자연 회복 (타이머에서 호출) ---
function naturalRegen(player) {
  let changed = false;
  if (player.hp < player.maxHp) {
    player.hp = Math.min(player.maxHp, player.hp + player.hpRegenAmount);
    changed = true;
  }
  if (player.mp < player.maxMp) {
    player.mp = Math.min(player.maxMp, player.mp + player.mpRegenAmount);
    changed = true;
  }
  return changed;
}

module.exports = {
  createNewPlayer,
  loadPlayer,
  savePlayer,
  calculateLevel,
  recalculateStats,
  equipItem,
  unequipItem,
  addItemToInventory,
  removeItemFromInventory,
  useItem,
  naturalRegen,
};
