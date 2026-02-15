const COMBAT_ABILITIES = {
  fighting: {
    id: 'fighting', name: '격투', category: 'weapon',
    description: '맨손 전투 숙련도. 레벨이 오를수록 격투 공격력이 증가합니다.',
    effectPerLevel: { physicalDamage: 0.4, evasion: 0.15 },
  },
  staffHammer: {
    id: 'staffHammer', name: '봉·해머', category: 'weapon',
    description: '봉과 해머류 무기 숙련도.',
    effectPerLevel: { physicalDamage: 0.5 },
  },
  sword: {
    id: 'sword', name: '검', category: 'weapon',
    description: '검의 숙련도. 레벨이 오를수록 검의 위력이 증가합니다.',
    effectPerLevel: { physicalDamage: 0.5 },
  },
  greatSword: {
    id: 'greatSword', name: '대검', category: 'weapon',
    description: '대검의 숙련도. 강력한 일격을 가할 수 있습니다.',
    effectPerLevel: { physicalDamage: 0.6 },
  },
  blade: {
    id: 'blade', name: '도', category: 'weapon',
    description: '도의 숙련도. 빠른 베기 공격에 능합니다.',
    effectPerLevel: { physicalDamage: 0.45, critRate: 0.1 },
  },
  greatBlade: {
    id: 'greatBlade', name: '대도', category: 'weapon',
    description: '대도의 숙련도. 넓은 범위의 베기 공격을 합니다.',
    effectPerLevel: { physicalDamage: 0.55, critRate: 0.05 },
  },
  axe: {
    id: 'axe', name: '도끼', category: 'weapon',
    description: '도끼의 숙련도. 강한 타격력을 가집니다.',
    effectPerLevel: { physicalDamage: 0.55 },
  },
  twoHandAxe: {
    id: 'twoHandAxe', name: '양손도끼', category: 'weapon',
    description: '양손도끼의 숙련도. 최고의 파괴력.',
    effectPerLevel: { physicalDamage: 0.7 },
  },
  bow: {
    id: 'bow', name: '활', category: 'weapon',
    description: '활의 숙련도. 레벨이 오를수록 사격 위력이 증가합니다.',
    effectPerLevel: { physicalDamage: 0.4, accuracy: 0.3 },
  },
  dagger: {
    id: 'dagger', name: '단검', category: 'weapon',
    description: '단검의 숙련도. 빠른 공격과 치명타에 능합니다.',
    effectPerLevel: { physicalDamage: 0.3, critRate: 0.2 },
  },
  dualDagger: {
    id: 'dualDagger', name: '양손단검', category: 'weapon',
    description: '양손에 단검을 들고 싸우는 이도류 기술.',
    effectPerLevel: { physicalDamage: 0.35, critRate: 0.25 },
  },
  spear: {
    id: 'spear', name: '창·특수창', category: 'weapon',
    description: '창과 특수창의 숙련도. 긴 사거리 공격.',
    effectPerLevel: { physicalDamage: 0.55 },
  },
  giantBlade: {
    id: 'giantBlade', name: '거대도', category: 'weapon',
    description: '거대한 도의 숙련도. 2차 직업 전용 대형 무기.',
    effectPerLevel: { physicalDamage: 0.65, critRate: 0.05 },
  },
  giantSword: {
    id: 'giantSword', name: '거대검', category: 'weapon',
    description: '거대한 검의 숙련도. 2차 직업 전용 대형 무기.',
    effectPerLevel: { physicalDamage: 0.7 },
  },
  giantAxe: {
    id: 'giantAxe', name: '거대도끼', category: 'weapon',
    description: '거대한 도끼의 숙련도. 2차 직업 전용 최강 무기.',
    effectPerLevel: { physicalDamage: 0.8 },
  },
  staff: {
    id: 'staff', name: '스태프', category: 'weapon',
    description: '스태프의 숙련도. 마법 공격력이 증가합니다.',
    effectPerLevel: { magicDamage: 0.5 },
  },
  stringInstrument: {
    id: 'stringInstrument', name: '현금', category: 'weapon',
    description: '현악기 연주 숙련도. 마법 능력이 향상됩니다.',
    effectPerLevel: { magicDamage: 0.35, maxMp: 0.5 },
  },
  guitar: {
    id: 'guitar', name: '기타', category: 'weapon',
    description: '기타 연주 숙련도. 음유시인 전용 악기.',
    effectPerLevel: { magicDamage: 0.4, maxMp: 0.3 },
  },
  bodySlam: {
    id: 'bodySlam', name: '몸통지르기', category: 'technique',
    description: '전신을 이용한 강력한 타격 기술.',
    effectPerLevel: { physicalDamage: 0.3, bonusDamage: 0.2 },
  },
  vitalityBoost: {
    id: 'vitalityBoost', name: '체력향상', category: 'body',
    description: '체력 단련으로 최대 HP가 증가합니다.',
    effectPerLevel: { maxHp: 1.5 },
  },
  meditation: {
    id: 'meditation', name: '명상', category: 'body',
    description: '정신 수련. 최대 MP가 증가합니다.',
    effectPerLevel: { maxMp: 1.5 },
  },
  manaBoost: {
    id: 'manaBoost', name: '마력향상', category: 'body',
    description: '마력 수련으로 마법 공격력이 증가합니다.',
    effectPerLevel: { magicDamage: 0.3 },
  },
  magicDefense: {
    id: 'magicDefense', name: '마법방어', category: 'body',
    description: '마법 저항력이 향상됩니다.',
    effectPerLevel: { mr: 0.3 },
  },
  agilityBoost: {
    id: 'agilityBoost', name: '민첩향상', category: 'body',
    description: '민첩 수련으로 공격속도와 회피율이 증가합니다.',
    effectPerLevel: { evasion: 0.2, attackSpeed: 0.1 },
  },
  concentration: {
    id: 'concentration', name: '집중', category: 'body',
    description: '집중력으로 명중률과 치명타율이 증가합니다.',
    effectPerLevel: { accuracy: 0.3, critRate: 0.1 },
  },
  evasion: {
    id: 'evasion', name: '회피', category: 'body',
    description: '회피 능력. 적 공격을 피할 확률이 증가합니다.',
    effectPerLevel: { evasion: 0.3 },
  },
};

module.exports = { COMBAT_ABILITIES };
