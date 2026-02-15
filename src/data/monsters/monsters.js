// ============================================================
// monsters.js - 몬스터 데이터
// ============================================================
// 각 지역별 몬스터 정보: 이름, 스탯, 드롭 테이블, 경험치 등
// ============================================================

const MONSTERS = {
  // --- 수련의 숲 (Lv 1~5) ---
  slime: {
    id: 'slime', name: '슬라임', icon: '[슬]',
    level: 1, hp: 20, mp: 0,
    str: 3, agi: 2, vit: 2, int: 0,
    ac: 0, mr: 0,
    exp: 5, gold: 3,
    attackSpeed: 3000,
    area: 'trainingForest',
    drops: [
      { itemId: 'herb', chance: 30, min: 1, max: 2 },
    ],
    description: '말랑말랑한 슬라임. 초보 모험가의 첫 상대.',
  },
  wildRabbit: {
    id: 'wildRabbit', name: '야생 토끼', icon: '[토]',
    level: 2, hp: 25, mp: 0,
    str: 4, agi: 6, vit: 2, int: 0,
    ac: 0, mr: 0,
    exp: 7, gold: 4,
    attackSpeed: 2500,
    area: 'trainingForest',
    drops: [
      { itemId: 'leather', chance: 25, min: 1, max: 1 },
    ],
    description: '빠르게 움직이는 야생 토끼.',
  },
  youngWolf: {
    id: 'youngWolf', name: '어린 늑대', icon: '[늑]',
    level: 3, hp: 35, mp: 0,
    str: 6, agi: 5, vit: 3, int: 0,
    ac: 1, mr: 0,
    exp: 10, gold: 6,
    attackSpeed: 2800,
    area: 'trainingForest',
    drops: [
      { itemId: 'leather', chance: 30, min: 1, max: 2 },
      { itemId: 'branch', chance: 20, min: 1, max: 1 },
    ],
    description: '무리에서 떨어진 어린 늑대.',
  },

  // --- 고블린 동굴 (Lv 5~10) ---
  goblin: {
    id: 'goblin', name: '고블린', icon: '[고]',
    level: 5, hp: 50, mp: 0,
    str: 8, agi: 6, vit: 5, int: 1,
    ac: 2, mr: 0,
    exp: 15, gold: 10,
    attackSpeed: 2800,
    area: 'goblinCave',
    drops: [
      { itemId: 'rustDagger', chance: 5, min: 1, max: 1 },
      { itemId: 'ironOre', chance: 20, min: 1, max: 2 },
      { itemId: 'smallHpPotion', chance: 15, min: 1, max: 1 },
    ],
    description: '동굴에 사는 교활한 고블린.',
  },
  goblinArcher: {
    id: 'goblinArcher', name: '고블린 궁수', icon: '[고궁]',
    level: 7, hp: 45, mp: 0,
    str: 7, agi: 10, vit: 4, int: 2,
    ac: 1, mr: 0,
    exp: 20, gold: 12,
    attackSpeed: 2500,
    area: 'goblinCave',
    drops: [
      { itemId: 'shortBow', chance: 3, min: 1, max: 1 },
      { itemId: 'branch', chance: 25, min: 1, max: 3 },
    ],
    description: '먼 거리에서 화살을 쏘는 고블린.',
  },
  goblinChief: {
    id: 'goblinChief', name: '고블린 족장', icon: '[족장]',
    level: 10, hp: 120, mp: 20,
    str: 15, agi: 8, vit: 10, int: 5,
    ac: 5, mr: 2,
    exp: 50, gold: 30,
    attackSpeed: 2500,
    area: 'goblinCave',
    isBoss: true,
    drops: [
      { itemId: 'ironSword', chance: 10, min: 1, max: 1 },
      { itemId: 'leatherArmor', chance: 8, min: 1, max: 1 },
      { itemId: 'copperRing', chance: 5, min: 1, max: 1 },
      { itemId: 'enchantStone', chance: 3, min: 1, max: 1 },
    ],
    description: '고블린 무리를 이끄는 족장. 주의!',
  },

  // --- 잊혀진 광산 (Lv 10~20) ---
  rockGolem: {
    id: 'rockGolem', name: '바위 골렘', icon: '[골]',
    level: 12, hp: 150, mp: 0,
    str: 18, agi: 3, vit: 20, int: 0,
    ac: 10, mr: 0,
    exp: 35, gold: 15,
    attackSpeed: 4000,
    area: 'forgottenMine',
    drops: [
      { itemId: 'ironOre', chance: 50, min: 2, max: 5 },
      { itemId: 'enchantStone', chance: 5, min: 1, max: 1 },
    ],
    description: '광산 깊은 곳에 사는 바위 골렘. 느리지만 강하다.',
  },
  darkBat: {
    id: 'darkBat', name: '어둠 박쥐', icon: '[박]',
    level: 11, hp: 60, mp: 10,
    str: 10, agi: 15, vit: 5, int: 5,
    ac: 2, mr: 3,
    exp: 25, gold: 12,
    attackSpeed: 2000,
    area: 'forgottenMine',
    drops: [
      { itemId: 'leather', chance: 20, min: 1, max: 2 },
      { itemId: 'magicCrystal', chance: 8, min: 1, max: 1 },
    ],
    description: '빠르게 날아다니는 어둠의 박쥐.',
  },
  skeleton: {
    id: 'skeleton', name: '스켈레톤', icon: '[해]',
    level: 15, hp: 100, mp: 0,
    str: 14, agi: 8, vit: 10, int: 0,
    ac: 5, mr: 0,
    exp: 40, gold: 20,
    attackSpeed: 2800,
    area: 'forgottenMine',
    drops: [
      { itemId: 'boneNecklace', chance: 5, min: 1, max: 1 },
      { itemId: 'ironSword', chance: 3, min: 1, max: 1 },
      { itemId: 'ironOre', chance: 30, min: 1, max: 3 },
    ],
    description: '뼈만 남은 언데드. 은 무기에 약하다.',
  },

  // --- 어둠의 숲 (Lv 20~35) ---
  werewolf: {
    id: 'werewolf', name: '늑대인간', icon: '[인늑]',
    level: 22, hp: 200, mp: 0,
    str: 25, agi: 18, vit: 15, int: 5,
    ac: 8, mr: 3,
    exp: 60, gold: 35,
    attackSpeed: 2200,
    area: 'darkForest',
    drops: [
      { itemId: 'leather', chance: 40, min: 2, max: 4 },
      { itemId: 'leatherGloves', chance: 5, min: 1, max: 1 },
    ],
    description: '보름달 아래 변신하는 늑대인간.',
  },
  darkMage: {
    id: 'darkMage', name: '다크 메이지', icon: '[흑마]',
    level: 25, hp: 120, mp: 100,
    str: 8, agi: 10, vit: 8, int: 25,
    ac: 3, mr: 15,
    exp: 70, gold: 40,
    attackSpeed: 3000,
    area: 'darkForest',
    drops: [
      { itemId: 'oakStaff', chance: 3, min: 1, max: 1 },
      { itemId: 'magicCrystal', chance: 20, min: 1, max: 3 },
      { itemId: 'mediumMpPotion', chance: 10, min: 1, max: 1 },
    ],
    description: '어둠의 마법을 사용하는 마법사.',
  },
  treant: {
    id: 'treant', name: '트렌트', icon: '[나무]',
    level: 30, hp: 350, mp: 50,
    str: 30, agi: 5, vit: 30, int: 10,
    ac: 15, mr: 5,
    exp: 100, gold: 50,
    attackSpeed: 4000,
    area: 'darkForest',
    isBoss: true,
    drops: [
      { itemId: 'branch', chance: 80, min: 5, max: 10 },
      { itemId: 'steelSword', chance: 5, min: 1, max: 1 },
      { itemId: 'chainMail', chance: 4, min: 1, max: 1 },
      { itemId: 'highEnchantStone', chance: 3, min: 1, max: 1 },
    ],
    description: '숲의 수호자. 거대한 고목이 살아 움직인다.',
  },
};

module.exports = { MONSTERS };
