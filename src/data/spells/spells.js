// ============================================================
// spells.js - 마법 스펠 데이터 (24종)
// ============================================================
// 각 스펠은 이름, 타입, MP 소모량, 효과, 최대 레벨 등을 가집니다.
// 스펠 최대 레벨은 INT 스탯에 의해 결정됩니다 (INT 2당 +1레벨).
// ============================================================

const SPELLS = {
  // --- 공격 마법 (8종) ---
  fireBolt: {
    id: 'fireBolt', name: '파이어 볼트', type: 'attack', element: 'fire',
    icon: '[불]', mpCost: 8, baseDamage: 15, damagePerLevel: 5,
    maxLevel: 10, requiredInt: 5,
    description: '화염 탄환을 발사합니다.',
  },
  iceBolt: {
    id: 'iceBolt', name: '아이스 볼트', type: 'attack', element: 'ice',
    icon: '[빙]', mpCost: 10, baseDamage: 12, damagePerLevel: 6,
    maxLevel: 10, requiredInt: 5,
    description: '얼음 탄환을 발사합니다. 감속 효과.',
  },
  lightningBolt: {
    id: 'lightningBolt', name: '라이트닝 볼트', type: 'attack', element: 'lightning',
    icon: '[뢰]', mpCost: 15, baseDamage: 20, damagePerLevel: 8,
    maxLevel: 10, requiredInt: 10,
    description: '강력한 번개를 내리칩니다.',
  },
  fireBall: {
    id: 'fireBall', name: '파이어볼', type: 'attack', element: 'fire',
    icon: '[화]', mpCost: 25, baseDamage: 35, damagePerLevel: 10,
    maxLevel: 10, requiredInt: 15,
    description: '거대한 화염구를 던집니다.',
  },
  blizzard: {
    id: 'blizzard', name: '블리자드', type: 'attack', element: 'ice',
    icon: '[빙]', mpCost: 40, baseDamage: 50, damagePerLevel: 15,
    maxLevel: 10, requiredInt: 25,
    description: '넓은 범위에 눈보라를 일으킵니다.',
  },
  thunderStorm: {
    id: 'thunderStorm', name: '썬더스톰', type: 'attack', element: 'lightning',
    icon: '[뢰]', mpCost: 45, baseDamage: 55, damagePerLevel: 12,
    maxLevel: 10, requiredInt: 30,
    description: '번개 폭풍을 일으킵니다.',
  },
  meteor: {
    id: 'meteor', name: '메테오', type: 'attack', element: 'fire',
    icon: '[화]', mpCost: 80, baseDamage: 100, damagePerLevel: 25,
    maxLevel: 5, requiredInt: 50,
    description: '하늘에서 운석을 떨어뜨립니다. 최강의 공격 마법.',
  },
  darkArrow: {
    id: 'darkArrow', name: '다크 애로우', type: 'attack', element: 'dark',
    icon: '[암]', mpCost: 20, baseDamage: 25, damagePerLevel: 8,
    maxLevel: 10, requiredInt: 12,
    description: '어둠의 화살을 발사합니다.',
  },

  // --- 치유 마법 (5종) ---
  heal: {
    id: 'heal', name: '힐', type: 'heal', element: 'holy',
    icon: '[치]', mpCost: 10, baseHeal: 25, healPerLevel: 10,
    maxLevel: 10, requiredInt: 5,
    description: 'HP를 회복합니다.',
  },
  greatHeal: {
    id: 'greatHeal', name: '그레이트 힐', type: 'heal', element: 'holy',
    icon: '[치]', mpCost: 25, baseHeal: 60, healPerLevel: 20,
    maxLevel: 10, requiredInt: 15,
    description: '더 많은 HP를 회복합니다.',
  },
  fullHeal: {
    id: 'fullHeal', name: '풀 힐', type: 'heal', element: 'holy',
    icon: '[치]', mpCost: 60, baseHeal: 200, healPerLevel: 50,
    maxLevel: 5, requiredInt: 35,
    description: 'HP를 대량 회복합니다.',
  },
  manaRecovery: {
    id: 'manaRecovery', name: '마나 리커버리', type: 'heal', element: 'arcane',
    icon: '[마]', mpCost: 0, baseHeal: 15, healPerLevel: 5,
    maxLevel: 10, requiredInt: 10, healType: 'mp',
    description: 'MP를 소량 회복합니다. (MP 소모 없음)',
  },
  resurrection: {
    id: 'resurrection', name: '리저렉션', type: 'heal', element: 'holy',
    icon: '[치]', mpCost: 100, baseHeal: 0, healPerLevel: 0,
    maxLevel: 3, requiredInt: 40,
    description: '전투 불능 상태에서 부활합니다. 비숍 전용.',
  },

  // --- 버프 마법 (6종) ---
  bless: {
    id: 'bless', name: '블레스', type: 'buff', element: 'holy',
    icon: '[축]', mpCost: 15, duration: 60,
    effect: { str: 2, agi: 2 }, effectPerLevel: { str: 1, agi: 1 },
    maxLevel: 10, requiredInt: 8,
    description: 'STR과 AGI를 일시적으로 증가시킵니다.',
  },
  shield: {
    id: 'shield', name: '실드', type: 'buff', element: 'arcane',
    icon: '[방]', mpCost: 12, duration: 60,
    effect: { ac: 3 }, effectPerLevel: { ac: 1 },
    maxLevel: 10, requiredInt: 6,
    description: '마법의 방패로 AC를 증가시킵니다.',
  },
  haste: {
    id: 'haste', name: '헤이스트', type: 'buff', element: 'arcane',
    icon: '[속]', mpCost: 20, duration: 45,
    effect: { agi: 5 }, effectPerLevel: { agi: 2 },
    maxLevel: 10, requiredInt: 12,
    description: '이동 속도와 공격 속도를 높입니다.',
  },
  magicArmor: {
    id: 'magicArmor', name: '매직 아머', type: 'buff', element: 'arcane',
    icon: '[방]', mpCost: 25, duration: 60,
    effect: { mr: 5 }, effectPerLevel: { mr: 2 },
    maxLevel: 10, requiredInt: 15,
    description: '마법 방어력을 증가시킵니다.',
  },
  might: {
    id: 'might', name: '마이트', type: 'buff', element: 'holy',
    icon: '[힘]', mpCost: 18, duration: 60,
    effect: { str: 5 }, effectPerLevel: { str: 2 },
    maxLevel: 10, requiredInt: 10,
    description: 'STR을 크게 증가시킵니다.',
  },
  wisdom: {
    id: 'wisdom', name: '위즈덤', type: 'buff', element: 'holy',
    icon: '[지]', mpCost: 18, duration: 60,
    effect: { int: 5 }, effectPerLevel: { int: 2 },
    maxLevel: 10, requiredInt: 10,
    description: 'INT를 크게 증가시킵니다.',
  },

  // --- 디버프/유틸 마법 (5종) ---
  poison: {
    id: 'poison', name: '포이즌', type: 'debuff', element: 'dark',
    icon: '[독]', mpCost: 12, duration: 30,
    effect: { dot: 3 }, effectPerLevel: { dot: 2 },
    maxLevel: 10, requiredInt: 8,
    description: '대상에게 독을 겁니다. 지속 피해.',
  },
  slow: {
    id: 'slow', name: '슬로우', type: 'debuff', element: 'ice',
    icon: '[감]', mpCost: 10, duration: 20,
    effect: { agi: -3 }, effectPerLevel: { agi: -1 },
    maxLevel: 10, requiredInt: 7,
    description: '대상의 이동 속도를 감소시킵니다.',
  },
  curse: {
    id: 'curse', name: '커스', type: 'debuff', element: 'dark',
    icon: '[저]', mpCost: 20, duration: 30,
    effect: { str: -3, agi: -3 }, effectPerLevel: { str: -1, agi: -1 },
    maxLevel: 10, requiredInt: 15,
    description: '대상의 능력치를 저하시킵니다.',
  },
  teleport: {
    id: 'teleport', name: '텔레포트', type: 'utility', element: 'arcane',
    icon: '[이]', mpCost: 30,
    maxLevel: 3, requiredInt: 20,
    description: '마을로 즉시 귀환합니다.',
  },
  detect: {
    id: 'detect', name: '디텍트', type: 'utility', element: 'arcane',
    icon: '[탐]', mpCost: 8,
    maxLevel: 5, requiredInt: 5,
    description: '주변의 숨겨진 몬스터나 아이템을 감지합니다.',
  },
};

module.exports = { SPELLS };
