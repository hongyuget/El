// ============================================================
// balance.js - 게임 밸런스 데이터 (카운트, 그레이드, 성장 공식)
// ============================================================
// 이 파일은 게임의 모든 수치 밸런스를 중앙에서 관리합니다.
// 밸런스를 조절하고 싶으면 이 파일의 숫자만 변경하면 됩니다.
// ============================================================

// --- 어빌리티 카운트 테이블 ---
// 어빌리티는 0.00 ~ 100.00까지 성장합니다.
// 0.01을 올리기 위해 필요한 '카운트(경험치)'가 레벨이 높을수록 증가합니다.
// 각 구간(10레벨 단위)별로 0.01당 필요한 카운트 수를 정의합니다.
const ABILITY_COUNT_TABLE = [
  { minLevel: 0,  maxLevel: 10,  countPer001: 5   },
  { minLevel: 10, maxLevel: 20,  countPer001: 8   },
  { minLevel: 20, maxLevel: 30,  countPer001: 13  },
  { minLevel: 30, maxLevel: 40,  countPer001: 20  },
  { minLevel: 40, maxLevel: 50,  countPer001: 32  },
  { minLevel: 50, maxLevel: 60,  countPer001: 50  },
  { minLevel: 60, maxLevel: 70,  countPer001: 77  },
  { minLevel: 70, maxLevel: 80,  countPer001: 100 },
  { minLevel: 80, maxLevel: 90,  countPer001: 110 },
  { minLevel: 90, maxLevel: 100, countPer001: 100 },
];
// 총 카운트: 5k+8k+13k+20k+32k+50k+77k+100k+110k+100k = 515,000 (0그레이드)

// --- 그레이드 시스템 ---
// 어빌리티가 100.00에 도달하면 '환생(그레이드 업)'을 할 수 있습니다.
// 환생 시: 어빌리티 0으로 초기화 + 해당 무기 물리 데미지 +20
// 그레이드가 올라갈수록 총 필요 카운트가 1.2배씩 증가합니다.
const GRADE_SYSTEM = {
  maxGrade: 10,
  multiplierPerGrade: 1.2,
  bonusDamagePerGrade: 20,
  totalCountByGrade: {
    0: 515000,
    1: 618000,
    2: 741600,
    3: 889920,
    4: 1067904,
    5: 1281485,
    6: 1537782,
    7: 1845338,
    8: 2214406,
    9: 2657287,
    10: 3188745,
  },
};

// --- 캐릭터 초기 스탯 ---
const INITIAL_STATS = {
  level: 0,
  hp: 100,
  maxHp: 100,
  mp: 100,
  maxMp: 100,
  str: 5,
  agi: 5,
  vit: 5,
  int: 5,
  ac: 0,
  mr: 0,
  hpRegenSpeed: 10,
  hpRegenAmount: 1,
  mpRegenSpeed: 10,
  mpRegenAmount: 1,
  gold: 100,
  exp: 0,
};

// --- 스탯 공식 ---
const STAT_FORMULAS = {
  maxMp: (int, level) => int * 10 + level * 2,
  physicalDamage: (str) => str,
  magicDamage: (int) => int,
  maxSpellLevel: (int) => Math.floor(int / 2),
  hpRegenSpeed: (vit) => Math.max(1, 10 - Math.floor(vit / 15)),
  hpRegenAmount: (vit) => 1 + Math.floor(vit / 15),
  attackSpeed: (agi) => Math.max(1000, 3000 - agi * 20),
  evasionRate: (agi) => Math.min(50, agi * 0.5),
};

// --- 직업 포인트 시스템 ---
// 해당 직업군 어빌리티 2.00 상승당 1포인트 획득 (최대 100)
const JOB_POINT_SYSTEM = {
  abilityPerPoint: 2.0,
  maxPoints: 100,
};

// --- 전투 밸런스 ---
const COMBAT_BALANCE = {
  baseCritRate: 5,
  baseCritMultiplier: 1.5,
  hpUpChanceOnAttack: 3,
  minDamage: 1,
};

module.exports = {
  ABILITY_COUNT_TABLE,
  GRADE_SYSTEM,
  INITIAL_STATS,
  STAT_FORMULAS,
  JOB_POINT_SYSTEM,
  COMBAT_BALANCE,
};
