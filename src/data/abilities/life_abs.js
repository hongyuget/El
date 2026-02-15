const LIFE_ABILITIES = {
  undergroundExplore: {
    id: 'undergroundExplore', name: '지하탐색', category: 'exploration',
    description: '지하 던전을 탐색하는 기술. 숨겨진 통로를 발견할 수 있습니다.',
    effectPerLevel: { findHidden: 0.3, moveSpeed: 0.1 },
  },
  excavation: {
    id: 'excavation', name: '발굴', category: 'gathering',
    description: '유물과 보물을 발굴하는 기술.',
    effectPerLevel: { gatherSpeed: 0.3, rareChance: 0.15 },
  },
  fishing: {
    id: 'fishing', name: '낚시', category: 'gathering',
    description: '물고기를 잡는 기술. 레벨이 오를수록 귀한 물고기를 낚을 수 있습니다.',
    effectPerLevel: { gatherSpeed: 0.2, rareChance: 0.2 },
  },
  conversation: {
    id: 'conversation', name: '대화', category: 'social',
    description: 'NPC와의 대화 능력. 정보 수집과 가격 흥정에 유리합니다.',
    effectPerLevel: { shopDiscount: 0.1, infoChance: 0.2 },
  },
  stealing: {
    id: 'stealing', name: '훔치기', category: 'social',
    description: '몬스터에게서 아이템을 훔치는 기술.',
    effectPerLevel: { stealChance: 0.2 },
  },
  cooking: {
    id: 'cooking', name: '요리', category: 'crafting',
    description: '음식을 만드는 기술. 버프 음식을 제작할 수 있습니다.',
    effectPerLevel: { craftSuccess: 0.3, buffDuration: 0.2 },
  },
  jewelcraft: {
    id: 'jewelcraft', name: '세공', category: 'crafting',
    description: '보석과 장신구를 세공하는 기술.',
    effectPerLevel: { craftSuccess: 0.3, qualityBonus: 0.15 },
  },
  smithing: {
    id: 'smithing', name: '스미스', category: 'crafting',
    description: '금속을 다루어 무기와 방어구를 제작하는 기술.',
    effectPerLevel: { craftSuccess: 0.3, qualityBonus: 0.1 },
  },
  pathfinding: {
    id: 'pathfinding', name: '길탐색', category: 'exploration',
    description: '미지의 길을 찾아내는 탐색가 전용 기술.',
    effectPerLevel: { findHidden: 0.4, moveSpeed: 0.15 },
  },
  divineFishing: {
    id: 'divineFishing', name: '신선낚시', category: 'gathering',
    description: '자연인 전용 고급 낚시 기술. 전설의 물고기를 낚을 수 있습니다.',
    effectPerLevel: { gatherSpeed: 0.3, rareChance: 0.4 },
  },
};

module.exports = { LIFE_ABILITIES };
