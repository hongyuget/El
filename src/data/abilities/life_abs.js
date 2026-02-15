// ============================================================
// life_abs.js - 생활 기술 어빌리티 데이터
// ============================================================
// 채집, 제작, 탐색 등 비전투 생활 관련 어빌리티를 정의합니다.
// ============================================================

const LIFE_ABILITIES = {
  // --- 채집 기술 ---
  logging: {
    id: 'logging', name: '벌목', category: 'gathering',
    description: '나무를 베는 기술. 레벨이 오를수록 고급 목재를 채집할 수 있습니다.',
    effectPerLevel: { gatherSpeed: 0.3, rareChance: 0.1 },
  },
  mining: {
    id: 'mining', name: '채광', category: 'gathering',
    description: '광석을 캐는 기술. 레벨이 오를수록 고급 광석을 채굴할 수 있습니다.',
    effectPerLevel: { gatherSpeed: 0.3, rareChance: 0.1 },
  },
  herbalism: {
    id: 'herbalism', name: '약초학', category: 'gathering',
    description: '약초를 채집하는 기술. 레벨이 오를수록 희귀 약초를 찾을 수 있습니다.',
    effectPerLevel: { gatherSpeed: 0.3, rareChance: 0.15 },
  },
  fishing: {
    id: 'fishing', name: '낚시', category: 'gathering',
    description: '물고기를 잡는 기술. 레벨이 오를수록 귀한 물고기를 낚을 수 있습니다.',
    effectPerLevel: { gatherSpeed: 0.2, rareChance: 0.2 },
  },
  skinning: {
    id: 'skinning', name: '가죽채집', category: 'gathering',
    description: '몬스터에게서 가죽을 벗기는 기술.',
    effectPerLevel: { gatherSpeed: 0.3, rareChance: 0.1 },
  },

  // --- 제작 기술 ---
  weaponCraft: {
    id: 'weaponCraft', name: '무기제작', category: 'crafting',
    description: '무기를 만드는 기술. 레벨이 오를수록 강한 무기를 만들 수 있습니다.',
    effectPerLevel: { craftSuccess: 0.3, qualityBonus: 0.1 },
  },
  armorCraft: {
    id: 'armorCraft', name: '방어구제작', category: 'crafting',
    description: '방어구를 만드는 기술. 레벨이 오를수록 튼튼한 방어구를 만들 수 있습니다.',
    effectPerLevel: { craftSuccess: 0.3, qualityBonus: 0.1 },
  },
  alchemy: {
    id: 'alchemy', name: '연금술', category: 'crafting',
    description: '회복약과 물약을 만드는 기술.',
    effectPerLevel: { craftSuccess: 0.3, potionEffect: 0.2 },
  },
  cooking: {
    id: 'cooking', name: '요리', category: 'crafting',
    description: '음식을 만드는 기술. 버프 음식을 제작할 수 있습니다.',
    effectPerLevel: { craftSuccess: 0.3, buffDuration: 0.2 },
  },
  jewelCraft: {
    id: 'jewelCraft', name: '세공', category: 'crafting',
    description: '장신구를 만드는 기술.',
    effectPerLevel: { craftSuccess: 0.3, qualityBonus: 0.15 },
  },
  enchanting: {
    id: 'enchanting', name: '마법부여', category: 'crafting',
    description: '장비에 마법 효과를 부여하는 기술.',
    effectPerLevel: { enchantSuccess: 0.3, enchantPower: 0.1 },
  },

  // --- 탐색 기술 ---
  exploration: {
    id: 'exploration', name: '탐험', category: 'exploration',
    description: '새로운 지역을 탐험하는 기술. 숨겨진 장소를 발견할 수 있습니다.',
    effectPerLevel: { findHidden: 0.2, moveSpeed: 0.1 },
  },
  trapDetection: {
    id: 'trapDetection', name: '함정탐지', category: 'exploration',
    description: '함정을 감지하고 해제하는 기술.',
    effectPerLevel: { detectChance: 0.3 },
  },
  treasureHunt: {
    id: 'treasureHunt', name: '보물탐색', category: 'exploration',
    description: '보물상자를 발견할 확률을 높이는 기술.',
    effectPerLevel: { treasureChance: 0.2 },
  },
};

module.exports = { LIFE_ABILITIES };
