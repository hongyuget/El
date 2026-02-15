// ============================================================
// acc.js - 장신구류 아이템 데이터
// ============================================================

const ACCESSORIES = {
  // --- 반지 (Ring) ---
  copperRing: {
    id: 'copperRing',
    name: '구리 반지',
    type: 'accessory',
    subType: 'ring',
    icon: '[반지]',
    bonusStat: { str: 1 },
    requiredLevel: 0,
    price: 200,
    sellPrice: 100,
    description: '구리로 만든 소박한 반지. STR +1',
  },
  ironRing: {
    id: 'ironRing',
    name: '철 반지',
    type: 'accessory',
    subType: 'ring',
    icon: '[반지]',
    bonusStat: { str: 2, vit: 1 },
    requiredLevel: 10,
    price: 800,
    sellPrice: 400,
    description: '철로 만든 튼튼한 반지. STR +2, VIT +1',
  },
  silverRing: {
    id: 'silverRing',
    name: '은 반지',
    type: 'accessory',
    subType: 'ring',
    icon: '[반지]',
    bonusStat: { int: 3, mr: 2 },
    requiredLevel: 20,
    price: 2000,
    sellPrice: 1000,
    description: '마력이 깃든 은반지. INT +3, MR +2',
  },

  // --- 목걸이 (Necklace) ---
  boneNecklace: {
    id: 'boneNecklace',
    name: '뼈 목걸이',
    type: 'accessory',
    subType: 'necklace',
    icon: '[목걸이]',
    bonusStat: { vit: 1 },
    requiredLevel: 0,
    price: 150,
    sellPrice: 75,
    description: '짐승의 뼈로 만든 목걸이. VIT +1',
  },
  silverNecklace: {
    id: 'silverNecklace',
    name: '은 목걸이',
    type: 'accessory',
    subType: 'necklace',
    icon: '[목걸이]',
    bonusStat: { int: 2, mp: 20 },
    requiredLevel: 10,
    price: 1000,
    sellPrice: 500,
    description: '은으로 만든 목걸이. INT +2, MP +20',
  },
  guardianAmulet: {
    id: 'guardianAmulet',
    name: '수호의 부적',
    type: 'accessory',
    subType: 'necklace',
    icon: '[목걸이]',
    bonusStat: { ac: 3, mr: 3 },
    requiredLevel: 25,
    price: 3500,
    sellPrice: 1750,
    description: '수호의 힘이 깃든 부적. AC +3, MR +3',
  },
};

module.exports = { ACCESSORIES };
