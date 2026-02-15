const JOBS = {
  beginner: {
    id: 'beginner',
    name: '초보자',
    icon: '[초]',
    tier: 0,
    description: '모험을 시작한 초보 모험가',
    statGrowth: [],
    abilities: [],
    jobChangeConditions: null,
  },

  monk: {
    id: 'monk',
    name: '무도가',
    icon: '[무]',
    tier: 1,
    description: '격투와 봉을 다루는 근접 전투가',
    statGrowth: [
      { stat: 'vit', direction: 'up', interval: 3, max: 30 },
      { stat: 'str', direction: 'down', interval: 5, max: 20 },
      { stat: 'int', direction: 'down', interval: 3, max: 10 },
    ],
    abilities: ['fighting', 'staffHammer', 'bodySlam', 'vitalityBoost'],
    jobChangeConditions: null,
  },

  fighter: {
    id: 'fighter',
    name: '투사',
    icon: '[투]',
    tier: 1,
    description: '창과 봉을 휘두르는 공격적 전사',
    statGrowth: [
      { stat: 'str', direction: 'up', interval: 3, max: 30 },
      { stat: 'vit', direction: 'up', interval: 10, max: 10 },
      { stat: 'int', direction: 'down', interval: 8, max: 10 },
      { stat: 'agi', direction: 'down', interval: 10, max: 10 },
    ],
    abilities: ['spear', 'staffHammer'],
    jobChangeConditions: null,
  },

  warrior: {
    id: 'warrior',
    name: '전사',
    icon: '[전]',
    tier: 1,
    description: '도끼를 다루는 힘의 전사',
    statGrowth: [
      { stat: 'str', direction: 'up', interval: 5, max: 30 },
      { stat: 'vit', direction: 'up', interval: 10, max: 10 },
      { stat: 'int', direction: 'down', interval: 9, max: 10 },
      { stat: 'agi', direction: 'down', interval: 10, max: 10 },
    ],
    abilities: ['axe', 'twoHandAxe'],
    jobChangeConditions: null,
  },

  swordsman: {
    id: 'swordsman',
    name: '검사',
    icon: '[검]',
    tier: 1,
    description: '검과 대검을 다루는 검의 달인',
    statGrowth: [
      { stat: 'str', direction: 'up', interval: 3, max: 30 },
      { stat: 'int', direction: 'up', interval: 10, max: 10 },
      { stat: 'agi', direction: 'down', interval: 8, max: 10 },
    ],
    abilities: ['sword', 'greatSword'],
    jobChangeConditions: null,
  },

  blademaster: {
    id: 'blademaster',
    name: '검객',
    icon: '[객]',
    tier: 1,
    description: '도와 대도를 휘두르는 날렵한 검객',
    statGrowth: [
      { stat: 'agi', direction: 'up', interval: 4, max: 30 },
      { stat: 'str', direction: 'up', interval: 10, max: 10 },
      { stat: 'int', direction: 'down', interval: 10, max: 10 },
    ],
    abilities: ['blade', 'greatBlade'],
    jobChangeConditions: null,
  },

  musician: {
    id: 'musician',
    name: '악사',
    icon: '[악]',
    tier: 1,
    description: '현악기로 마법을 다루는 연주자',
    statGrowth: [
      { stat: 'int', direction: 'up', interval: 4, max: 30 },
      { stat: 'agi', direction: 'up', interval: 10, max: 10 },
      { stat: 'str', direction: 'down', interval: 1, max: 10 },
      { stat: 'vit', direction: 'down', interval: 4, max: 10 },
    ],
    abilities: ['stringInstrument', 'meditation', 'manaBoost', 'magicDefense'],
    jobChangeConditions: null,
  },

  adventurer: {
    id: 'adventurer',
    name: '모험가',
    icon: '[모]',
    tier: 1,
    description: '다양한 생활 기술을 익힌 모험가',
    statGrowth: [
      { stat: 'vit', direction: 'up', interval: 3, max: 30 },
      { stat: 'str', direction: 'up', interval: 10, max: 10 },
      { stat: 'agi', direction: 'up', interval: 10, max: 10 },
      { stat: 'int', direction: 'up', interval: 10, max: 10 },
    ],
    abilities: ['undergroundExplore', 'excavation', 'fishing', 'conversation', 'stealing'],
    jobChangeConditions: null,
  },

  merchant: {
    id: 'merchant',
    name: '상인',
    icon: '[상]',
    tier: 1,
    description: '제작과 거래에 능한 상인',
    statGrowth: [
      { stat: 'agi', direction: 'up', interval: 4, max: 30 },
      { stat: 'int', direction: 'up', interval: 10, max: 10 },
      { stat: 'vit', direction: 'up', interval: 10, max: 10 },
      { stat: 'str', direction: 'down', interval: 2, max: 10 },
    ],
    abilities: ['cooking', 'jewelcraft', 'smithing', 'dagger'],
    jobChangeConditions: null,
  },

  archer: {
    id: 'archer',
    name: '궁사',
    icon: '[궁]',
    tier: 1,
    description: '활로 먼 거리에서 적을 사냥하는 궁수',
    statGrowth: [
      { stat: 'agi', direction: 'up', interval: 3, max: 30 },
      { stat: 'str', direction: 'up', interval: 10, max: 10 },
      { stat: 'int', direction: 'down', interval: 5, max: 10 },
      { stat: 'vit', direction: 'down', interval: 8, max: 10 },
    ],
    abilities: ['bow'],
    jobChangeConditions: null,
  },

  assassin: {
    id: 'assassin',
    name: '자객',
    icon: '[자]',
    tier: 1,
    description: '단검으로 급소를 노리는 암살자',
    statGrowth: [
      { stat: 'agi', direction: 'up', interval: 6, max: 20 },
      { stat: 'str', direction: 'up', interval: 7, max: 20 },
      { stat: 'int', direction: 'down', interval: 5, max: 10 },
    ],
    abilities: ['dagger', 'dualDagger', 'agilityBoost'],
    jobChangeConditions: null,
  },

  pureKnight: {
    id: 'pureKnight',
    name: '순수기사',
    icon: '[순기]',
    tier: 2,
    description: '순수한 무력으로 싸우는 최강의 기사',
    statGrowth: [
      { stat: 'str', direction: 'up', interval: 3, max: 70 },
      { stat: 'vit', direction: 'up', interval: 3, max: 70 },
      { stat: 'agi', direction: 'up', interval: 9, max: 30 },
      { stat: 'int', direction: 'down', interval: 5, max: 20 },
    ],
    abilities: ['twoHandAxe', 'dualDagger', 'giantBlade', 'giantSword', 'giantAxe', 'concentration', 'evasion'],
    jobChangeConditions: [
      { type: 'abilityAny', abilities: ['sword', 'greatSword', 'blade', 'greatBlade', 'spear', 'axe', 'staffHammer'], level: 100 },
      { type: 'abilityAny', abilities: ['fighting', 'dagger', 'bow'], level: 100 },
    ],
  },

  lightKnight: {
    id: 'lightKnight',
    name: '빛의기사',
    icon: '[빛기]',
    tier: 2,
    description: '빛의 마법과 무력을 겸비한 성기사',
    statGrowth: [
      { stat: 'str', direction: 'up', interval: 5, max: 60 },
      { stat: 'vit', direction: 'up', interval: 5, max: 60 },
      { stat: 'int', direction: 'up', interval: 10, max: 40 },
      { stat: 'agi', direction: 'down', interval: 6, max: 20 },
    ],
    abilities: ['twoHandAxe', 'giantBlade', 'giantSword', 'giantAxe', 'concentration', 'evasion', 'lightArmor', 'fearProtection', 'waterArmor', 'slowDown', 'lightning'],
    jobChangeConditions: [
      { type: 'abilityAny', abilities: ['sword', 'greatSword', 'blade', 'greatBlade', 'spear', 'axe', 'staffHammer'], level: 100 },
      { type: 'abilitySum', abilities: ['elMagic', 'danuMagic', 'mahaMagic', 'brigidMagic', 'brakiMagic', 'tesMagic'], minTotal: 30 },
    ],
  },

  darkKnight: {
    id: 'darkKnight',
    name: '어둠의기사',
    icon: '[암기]',
    tier: 2,
    description: '어둠의 마법과 무력을 겸비한 암흑기사',
    statGrowth: [
      { stat: 'str', direction: 'up', interval: 5, max: 60 },
      { stat: 'vit', direction: 'up', interval: 5, max: 60 },
      { stat: 'int', direction: 'up', interval: 10, max: 40 },
      { stat: 'agi', direction: 'down', interval: 6, max: 20 },
    ],
    abilities: ['twoHandAxe', 'giantBlade', 'giantSword', 'giantAxe', 'stoneSkin', 'curse'],
    jobChangeConditions: [
      { type: 'abilityAny', abilities: ['sword', 'greatSword', 'blade', 'greatBlade', 'spear', 'axe', 'staffHammer'], level: 100 },
      { type: 'abilitySum', abilities: ['elMagic', 'danuMagic', 'mahaMagic', 'brigidMagic', 'brakiMagic', 'tesMagic'], minTotal: 30 },
    ],
  },

  pureMage: {
    id: 'pureMage',
    name: '순수마법사',
    icon: '[순마]',
    tier: 2,
    description: '모든 신의 마법을 다루는 순수 마법사',
    statGrowth: [
      { stat: 'str', direction: 'down', interval: 5, max: 20 },
      { stat: 'vit', direction: 'down', interval: 5, max: 20 },
      { stat: 'int', direction: 'up', interval: 3, max: 70 },
      { stat: 'agi', direction: 'up', interval: 4, max: 60 },
    ],
    abilities: ['staff', 'elMagic', 'mahaMagic', 'danuMagic', 'brakiMagic', 'tesMagic', 'brigidMagic', 'lightArmor', 'fearProtection', 'waterArmor', 'slowDown', 'lightning', 'curse', 'stoneSkin'],
    jobChangeConditions: [
      { type: 'abilitySum', abilities: ['elMagic', 'danuMagic', 'mahaMagic', 'brigidMagic', 'brakiMagic', 'tesMagic'], minTotal: 40 },
    ],
  },

  lightMage: {
    id: 'lightMage',
    name: '빛의마법사',
    icon: '[빛마]',
    tier: 2,
    description: '빛의 마법과 전투를 겸비한 마법사',
    statGrowth: [
      { stat: 'str', direction: 'up', interval: 10, max: 40 },
      { stat: 'int', direction: 'up', interval: 5, max: 60 },
      { stat: 'agi', direction: 'up', interval: 5, max: 60 },
      { stat: 'vit', direction: 'down', interval: 6, max: 20 },
    ],
    abilities: ['staff', 'dualDagger', 'concentration', 'evasion', 'elMagic', 'mahaMagic', 'danuMagic', 'lightArmor', 'fearProtection', 'waterArmor', 'lightning'],
    jobChangeConditions: [
      { type: 'abilitySum', abilities: ['elMagic', 'danuMagic', 'mahaMagic', 'brigidMagic', 'brakiMagic', 'tesMagic'], minTotal: 30 },
      { type: 'abilityAny', abilities: ['fighting', 'dagger', 'bow'], level: 100 },
    ],
  },

  darkMage: {
    id: 'darkMage',
    name: '어둠의마법사',
    icon: '[암마]',
    tier: 2,
    description: '어둠의 마법과 전투를 겸비한 마법사',
    statGrowth: [
      { stat: 'str', direction: 'up', interval: 10, max: 40 },
      { stat: 'int', direction: 'up', interval: 5, max: 60 },
      { stat: 'agi', direction: 'up', interval: 5, max: 60 },
      { stat: 'vit', direction: 'down', interval: 6, max: 20 },
    ],
    abilities: ['staff', 'dualDagger', 'concentration', 'evasion', 'tesMagic', 'brakiMagic', 'brigidMagic', 'curse', 'stoneSkin'],
    jobChangeConditions: [
      { type: 'abilitySum', abilities: ['elMagic', 'danuMagic', 'mahaMagic', 'brigidMagic', 'brakiMagic', 'tesMagic'], minTotal: 30 },
      { type: 'abilityAny', abilities: ['fighting', 'dagger', 'bow'], level: 100 },
    ],
  },

  explorer: {
    id: 'explorer',
    name: '탐색가',
    icon: '[탐]',
    tier: 2,
    description: '미지의 세계를 탐험하는 전문 탐색가',
    statGrowth: [
      { stat: 'str', direction: 'up', interval: 10, max: 10 },
      { stat: 'int', direction: 'down', interval: 8, max: 20 },
      { stat: 'agi', direction: 'up', interval: 3, max: 70 },
      { stat: 'vit', direction: 'down', interval: 9, max: 20 },
    ],
    abilities: ['undergroundExplore', 'pathfinding', 'brel', 'brema', 'elimedium'],
    jobChangeConditions: [
      { type: 'abilityMin', ability: 'undergroundExplore', level: 25 },
    ],
  },

  naturalist: {
    id: 'naturalist',
    name: '자연인',
    icon: '[자연]',
    tier: 2,
    description: '자연과 하나가 된 낚시의 달인',
    statGrowth: [
      { stat: 'str', direction: 'up', interval: 9, max: 30 },
      { stat: 'int', direction: 'down', interval: 5, max: 20 },
      { stat: 'vit', direction: 'up', interval: 3, max: 40 },
      { stat: 'agi', direction: 'up', interval: 7, max: 40 },
    ],
    abilities: ['divineFishing'],
    jobChangeConditions: [
      { type: 'abilityMin', ability: 'fishing', level: 100 },
    ],
  },

  bard: {
    id: 'bard',
    name: '음유시인',
    icon: '[시인]',
    tier: 2,
    description: '신들의 노래로 아군을 강화하는 음유시인',
    statGrowth: [
      { stat: 'str', direction: 'up', interval: 10, max: 20 },
      { stat: 'int', direction: 'down', interval: 5, max: 20 },
      { stat: 'vit', direction: 'up', interval: 4, max: 50 },
      { stat: 'agi', direction: 'up', interval: 4, max: 50 },
    ],
    abilities: ['guitar', 'elSong', 'danuSong', 'tesSong', 'brigidSong', 'brakiSong', 'mahaSong'],
    jobChangeConditions: [
      { type: 'abilityAny', abilities: ['undergroundExplore', 'excavation', 'fishing'], level: 100 },
      { type: 'abilityMin', ability: 'conversation', level: 100 },
      { type: 'abilityMin', ability: 'stringInstrument', level: 10 },
    ],
  },

  spiritMaster: {
    id: 'spiritMaster',
    name: '정령술사',
    icon: '[정령]',
    tier: 3,
    description: '신들의 정령을 소환하고 조종하는 궁극의 존재',
    statGrowth: [
      { stat: 'str', direction: 'up', interval: 10, max: 20 },
      { stat: 'int', direction: 'down', interval: 5, max: 20 },
      { stat: 'vit', direction: 'up', interval: 4, max: 50 },
      { stat: 'agi', direction: 'up', interval: 4, max: 50 },
    ],
    abilities: ['summonEl', 'summonBrigid', 'summonDanu', 'summonBraki', 'summonMaha', 'summonTes'],
    jobChangeConditions: [
      { type: 'abilityAny', abilities: ['elSong', 'danuSong', 'tesSong', 'brigidSong', 'brakiSong', 'mahaSong'], level: 10 },
    ],
  },
};

function calculateStatBonus(job, jobPoints) {
  const bonuses = { str: 0, agi: 0, vit: 0, int: 0 };
  if (!job || !job.statGrowth) return bonuses;

  for (const growth of job.statGrowth) {
    const changes = Math.floor(jobPoints / growth.interval);
    const totalChange = Math.min(changes, growth.max);
    if (growth.direction === 'up') {
      bonuses[growth.stat] += totalChange;
    } else {
      bonuses[growth.stat] -= totalChange;
    }
  }
  return bonuses;
}

function checkJobChangeConditions(targetJob, playerAbilities) {
  if (!targetJob.jobChangeConditions) return { canChange: true, missing: [] };

  const missing = [];
  for (const cond of targetJob.jobChangeConditions) {
    if (cond.type === 'abilityAny') {
      const hasAny = cond.abilities.some(a => (playerAbilities[a] || 0) >= cond.level);
      if (!hasAny) {
        missing.push({ type: 'abilityAny', abilities: cond.abilities, required: cond.level });
      }
    } else if (cond.type === 'abilitySum') {
      const total = cond.abilities.reduce((sum, a) => sum + (playerAbilities[a] || 0), 0);
      if (total < cond.minTotal) {
        missing.push({ type: 'abilitySum', abilities: cond.abilities, required: cond.minTotal, current: total });
      }
    } else if (cond.type === 'abilityMin') {
      const current = playerAbilities[cond.ability] || 0;
      if (current < cond.level) {
        missing.push({ type: 'abilityMin', ability: cond.ability, required: cond.level, current });
      }
    }
  }
  return { canChange: missing.length === 0, missing };
}

module.exports = { JOBS, calculateStatBonus, checkJobChangeConditions };
