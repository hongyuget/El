// ============================================================
// combat_abs.js - 전투 기술 어빌리티 데이터
// ============================================================
// 무기별 숙련도와 신체능력 등 전투 관련 어빌리티를 정의합니다.
// ============================================================

const COMBAT_ABILITIES = {
  // --- 무기 숙련도 ---
  swordsmanship: {
    id: 'swordsmanship', name: '검술', category: 'weapon',
    description: '검의 숙련도. 레벨이 오를수록 검의 위력이 증가합니다.',
    effectPerLevel: { physicalDamage: 0.5 },
  },
  axeMastery: {
    id: 'axeMastery', name: '도술', category: 'weapon',
    description: '도끼의 숙련도. 레벨이 오를수록 도끼의 위력이 증가합니다.',
    effectPerLevel: { physicalDamage: 0.6 },
  },
  archery: {
    id: 'archery', name: '궁술', category: 'weapon',
    description: '활의 숙련도. 레벨이 오를수록 활의 위력이 증가합니다.',
    effectPerLevel: { physicalDamage: 0.4, accuracy: 0.3 },
  },
  spearmanship: {
    id: 'spearmanship', name: '창술', category: 'weapon',
    description: '창의 숙련도. 레벨이 오를수록 창의 위력이 증가합니다.',
    effectPerLevel: { physicalDamage: 0.55 },
  },
  dagger: {
    id: 'dagger', name: '단검술', category: 'weapon',
    description: '단검의 숙련도. 레벨이 오를수록 공격 속도와 치명타율이 증가합니다.',
    effectPerLevel: { physicalDamage: 0.3, critRate: 0.2 },
  },
  staffMastery: {
    id: 'staffMastery', name: '지팡이술', category: 'weapon',
    description: '지팡이의 숙련도. 레벨이 오를수록 마법 공격력이 증가합니다.',
    effectPerLevel: { magicDamage: 0.5 },
  },
  martialArts: {
    id: 'martialArts', name: '체술', category: 'weapon',
    description: '맨손 전투 숙련도. 레벨이 오를수록 맨손 공격력이 증가합니다.',
    effectPerLevel: { physicalDamage: 0.4, evasion: 0.2 },
  },
  shieldMastery: {
    id: 'shieldMastery', name: '방패술', category: 'weapon',
    description: '방패 숙련도. 레벨이 오를수록 방어력이 증가합니다.',
    effectPerLevel: { ac: 0.3 },
  },
  lance: {
    id: 'lance', name: '랜스', category: 'weapon',
    description: '랜스 숙련도. 레벨이 오를수록 돌진 공격력이 증가합니다.',
    effectPerLevel: { physicalDamage: 0.55, ac: 0.1 },
  },
  // --- 신체 능력 ---
  bodyTraining: {
    id: 'bodyTraining', name: '신체수련', category: 'body',
    description: '체력 단련. 레벨이 오를수록 최대 HP가 증가합니다.',
    effectPerLevel: { maxHp: 1 },
  },
  meditation: {
    id: 'meditation', name: '명상', category: 'body',
    description: '정신 수련. 레벨이 오를수록 최대 MP가 증가합니다.',
    effectPerLevel: { maxMp: 1 },
  },
  dodge: {
    id: 'dodge', name: '회피', category: 'body',
    description: '회피 능력. 레벨이 오를수록 적 공격을 피할 확률이 증가합니다.',
    effectPerLevel: { evasion: 0.3 },
  },
  heavyArmor: {
    id: 'heavyArmor', name: '중갑착용', category: 'body',
    description: '무거운 갑옷 착용 숙련도. AC 보너스.',
    effectPerLevel: { ac: 0.2 },
  },
  stealth: {
    id: 'stealth', name: '은신', category: 'body',
    description: '은신 능력. 레벨이 오를수록 선공 확률이 증가합니다.',
    effectPerLevel: { critRate: 0.3 },
  },
  tracking: {
    id: 'tracking', name: '추적', category: 'body',
    description: '추적 능력. 몬스터 발견 확률 증가.',
    effectPerLevel: { encounterRate: 0.2 },
  },
  thrust: {
    id: 'thrust', name: '찌르기', category: 'technique',
    description: '관통 기술. 방어력 무시 확률 증가.',
    effectPerLevel: { armorPierce: 0.2 },
  },
  powerStrike: {
    id: 'powerStrike', name: '강타', category: 'technique',
    description: '강력한 일격. 추가 데미지 확률 증가.',
    effectPerLevel: { bonusDamage: 0.5 },
  },
  doubleSlash: {
    id: 'doubleSlash', name: '이중참격', category: 'technique',
    description: '두 번 연속 공격. 이중 타격 확률 증가.',
    effectPerLevel: { doubleHitRate: 0.2 },
  },
  berserk: {
    id: 'berserk', name: '광폭화', category: 'technique',
    description: '공격력 대폭 증가, 방어력 감소. 버서커 전용.',
    effectPerLevel: { physicalDamage: 1.0, ac: -0.3 },
  },
};

module.exports = { COMBAT_ABILITIES };
