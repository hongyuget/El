// ============================================================
// maps.js - 그리드 맵 데이터
// ============================================================
// 각 지역의 그리드 크기, 몬스터 출현, 채집 포인트 등을 정의합니다.
// type: 'combat'(전투), 'gathering'(생활/채집)
// ============================================================

const MAPS = {
  // --- 전투 지역 ---
  trainingForest: {
    id: 'trainingForest',
    name: '수련의 숲',
    type: 'combat',
    icon: '[숲]',
    levelRange: [1, 5],
    gridSize: 5,
    maxMonsters: 4,
    respawnTime: 15,
    monsters: ['slime', 'wildRabbit', 'youngWolf'],
    description: '초보 모험가들이 수련하는 평화로운 숲.',
  },
  goblinCave: {
    id: 'goblinCave',
    name: '고블린 동굴',
    type: 'combat',
    icon: '[동굴]',
    levelRange: [5, 10],
    gridSize: 6,
    maxMonsters: 5,
    respawnTime: 20,
    monsters: ['goblin', 'goblinArcher', 'goblinChief'],
    description: '고블린들이 숨어 사는 어두운 동굴.',
  },
  forgottenMine: {
    id: 'forgottenMine',
    name: '잊혀진 광산',
    type: 'combat',
    icon: '[광산]',
    levelRange: [10, 20],
    gridSize: 7,
    maxMonsters: 5,
    respawnTime: 25,
    monsters: ['rockGolem', 'darkBat', 'skeleton'],
    description: '오래전 폐쇄된 광산. 언데드가 출몰한다.',
  },
  darkForest: {
    id: 'darkForest',
    name: '어둠의 숲',
    type: 'combat',
    icon: '[흑림]',
    levelRange: [20, 35],
    gridSize: 8,
    maxMonsters: 6,
    respawnTime: 30,
    monsters: ['werewolf', 'darkMage', 'treant'],
    description: '빛이 들지 않는 깊은 숲. 강력한 몬스터가 서식한다.',
  },

  // --- 생활/채집 지역 ---
  herbGarden: {
    id: 'herbGarden',
    name: '약초 정원',
    type: 'gathering',
    icon: '[정원]',
    levelRange: [1, 99],
    gridSize: 5,
    gatherNodes: 6,
    respawnTime: 30,
    resources: [
      { itemId: 'herb', chance: 70, min: 1, max: 3, requiredAbility: 'herbalism', requiredLevel: 0 },
    ],
    description: '다양한 약초가 자라는 정원.',
  },
  loggingCamp: {
    id: 'loggingCamp',
    name: '벌목 캠프',
    type: 'gathering',
    icon: '[캠프]',
    levelRange: [1, 99],
    gridSize: 5,
    gatherNodes: 5,
    respawnTime: 30,
    resources: [
      { itemId: 'branch', chance: 80, min: 1, max: 4, requiredAbility: 'logging', requiredLevel: 0 },
    ],
    description: '나무를 벨 수 있는 벌목장.',
  },
  ironMine: {
    id: 'ironMine',
    name: '철 광산',
    type: 'gathering',
    icon: '[광산]',
    levelRange: [5, 99],
    gridSize: 5,
    gatherNodes: 4,
    respawnTime: 45,
    resources: [
      { itemId: 'ironOre', chance: 60, min: 1, max: 3, requiredAbility: 'mining', requiredLevel: 5 },
      { itemId: 'magicCrystal', chance: 10, min: 1, max: 1, requiredAbility: 'mining', requiredLevel: 20 },
    ],
    description: '철광석을 채굴할 수 있는 광산.',
  },
};

module.exports = { MAPS };
