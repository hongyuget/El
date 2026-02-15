// ============================================================
// spells.js - 마법 스펠 데이터 (엘란시아 원작 기반 20종)
// ============================================================
// 각 스펠은 관련 신(어빌리티)에 따라 분류됩니다.
// 엘, 테스, 브리깃드, 다뉴, 마하, 브라키
// ============================================================

const SPELLS = {
  // --- 엘 (El) 계열 ---
  remedium: {
    id: 'remedium', name: '리메듐', god: 'el', relatedAbility: 'elMagic',
    type: 'heal', icon: '[엘]',
    mpCost: 6, target: 'select_user',
    minEffect: 10, maxEffect: 15,
    maxLevel: 10,
    description: '체력 10~15 회복',
  },
  laremedium: {
    id: 'laremedium', name: '라리메듐', god: 'el', relatedAbility: 'elMagic',
    type: 'heal', icon: '[엘]',
    mpCost: 15, target: 'select_user',
    minEffect: 15, maxEffect: 30,
    maxLevel: 10,
    description: '체력 15~30 회복',
  },
  elremedium: {
    id: 'elremedium', name: '엘리메듐', god: 'el', relatedAbility: 'elMagic',
    type: 'heal', icon: '[엘]',
    mpCost: 15, target: 'select_user',
    minEffect: 30, maxEffect: 40,
    maxLevel: 10,
    description: '체력 30~40 회복',
  },
  nap: {
    id: 'nap', name: '나프', god: 'el', relatedAbility: 'elMagic',
    type: 'attack', icon: '[엘]',
    mpCost: -1, target: 'select',
    special: 'hp_third',
    maxLevel: 10,
    description: '상대 체력 1/3 감소 (마력 1/3 소비)',
  },
  lightArmor: {
    id: 'lightArmor', name: '빛의갑옷', god: 'el', relatedAbility: 'elMagic',
    type: 'buff', icon: '[엘]',
    mpCost: 15, target: 'select',
    buffEffect: { ac: 10 },
    maxLevel: 10,
    description: 'AC(방어력) 10 증가',
  },

  // --- 테스 (Tes) 계열 ---
  beneficus: {
    id: 'beneficus', name: '베네피쿠스', god: 'tes', relatedAbility: 'tesMagic',
    type: 'debuff', icon: '[테]',
    mpCost: 8, target: 'select',
    statusEffect: 'poison',
    maxLevel: 10,
    description: '상대 중독 유도',
  },
  paras: {
    id: 'paras', name: '파라스', god: 'tes', relatedAbility: 'tesMagic',
    type: 'debuff', icon: '[테]',
    mpCost: 6, target: 'select',
    statusEffect: 'paralysis',
    maxLevel: 10,
    description: '상대 마비 유도',
  },
  curse: {
    id: 'curse', name: '저주', god: 'tes', relatedAbility: 'tesMagic',
    type: 'debuff', icon: '[테]',
    mpCost: 20, target: 'select',
    debuffEffect: { str: -5, agi: -5, vit: -5, int: -5 },
    maxLevel: 10,
    description: '모든 능력치 5 감소',
  },

  // --- 브리깃드 (Brigid) 계열 ---
  briss: {
    id: 'briss', name: '브리스', god: 'brigid', relatedAbility: 'brigidMagic',
    type: 'attack', icon: '[브]',
    mpCost: 7, target: 'select',
    minEffect: 36, maxEffect: 82,
    maxLevel: 10,
    description: '체력 36~82 감소',
  },
  pasti: {
    id: 'pasti', name: '파스티', god: 'brigid', relatedAbility: 'brigidMagic',
    type: 'attack', icon: '[브]',
    mpCost: 5, target: 'ground',
    special: 'fire_trap',
    maxLevel: 10,
    description: '밟으면 불이 붙는 함정 설치',
  },

  // --- 다뉴 (Danu) 계열 ---
  dara: {
    id: 'dara', name: '다라', god: 'danu', relatedAbility: 'danuMagic',
    type: 'attack', icon: '[다]',
    mpCost: 4, target: 'select',
    minEffect: 28, maxEffect: 57,
    maxLevel: 10,
    description: '체력 28~57 감소',
  },
  brel: {
    id: 'brel', name: '브렐', god: 'danu', relatedAbility: 'danuMagic',
    type: 'utility', icon: '[다]',
    mpCost: 0, target: 'self',
    special: 'hp_to_mp',
    maxLevel: 10,
    description: '체력을 마력으로 전환',
  },
  brema: {
    id: 'brema', name: '브레마', god: 'danu', relatedAbility: 'danuMagic',
    type: 'utility', icon: '[다]',
    mpCost: 0, target: 'self',
    special: 'mp_to_hp',
    maxLevel: 10,
    description: '마력을 체력으로 전환',
  },
  waterArmor: {
    id: 'waterArmor', name: '물의갑옷', god: 'danu', relatedAbility: 'danuMagic',
    type: 'buff', icon: '[다]',
    mpCost: 70, target: 'select',
    buffEffect: { ac: 7 },
    maxLevel: 10,
    description: 'AC(방어력) 7 증가',
  },
  slowDown: {
    id: 'slowDown', name: '감속', god: 'danu', relatedAbility: 'danuMagic',
    type: 'debuff', icon: '[다]',
    mpCost: 100, target: 'select',
    debuffEffect: { agi_percent: -50 },
    maxLevel: 10,
    description: '상대 AGI 50% 감소',
  },

  // --- 마하 (Maha) 계열 ---
  mass: {
    id: 'mass', name: '마스', god: 'maha', relatedAbility: 'mahaMagic',
    type: 'attack', icon: '[마]',
    mpCost: 8, target: 'select_aoe8',
    minEffect: 18, maxEffect: 44,
    maxLevel: 10,
    description: '체력 18~44 감소 (주변 8칸)',
  },
  lac: {
    id: 'lac', name: '라크', god: 'maha', relatedAbility: 'mahaMagic',
    type: 'attack', icon: '[마]',
    mpCost: 5, target: 'select',
    special: 'dot',
    maxLevel: 10,
    description: '일정 시간 지속 체력 감소',
  },
  lightning: {
    id: 'lightning', name: '번개', god: 'maha', relatedAbility: 'mahaMagic',
    type: 'attack', icon: '[마]',
    mpCost: 50, target: 'select_aoe8',
    minEffect: 1, maxEffect: 5,
    maxLevel: 10,
    description: '체력 1~5 감소 (주변 8칸)',
  },

  // --- 브라키 (Braki) 계열 ---
  suki: {
    id: 'suki', name: '슈키', god: 'braki', relatedAbility: 'brakiMagic',
    type: 'attack', icon: '[라]',
    mpCost: 6, target: 'select',
    minEffect: 32, maxEffect: 69,
    maxLevel: 10,
    description: '체력 32~69 감소',
  },
  stoneSkin: {
    id: 'stoneSkin', name: '스톤스킨', god: 'braki', relatedAbility: 'brakiMagic',
    type: 'buff', icon: '[라]',
    mpCost: 300, target: 'select',
    buffEffect: { ac_percent: 10 },
    maxLevel: 10,
    description: 'AC(방어력) 10% 증가',
  },
};

module.exports = { SPELLS };
