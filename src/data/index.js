// ============================================================
// index.js - 모든 게임 데이터를 하나로 묶는 허브
// ============================================================
// 다른 파일에서 데이터가 필요하면 이 파일 하나만 불러오면 됩니다.
// 예: const gameData = require('./src/data');
// ============================================================

const { ABILITY_COUNT_TABLE, GRADE_SYSTEM, INITIAL_STATS, STAT_FORMULAS, JOB_POINT_SYSTEM, COMBAT_BALANCE } = require('./balance');
const { JOBS } = require('./jobs');
const { WEAPONS } = require('./items/weapons');
const { ARMORS } = require('./items/armors');
const { ACCESSORIES } = require('./items/acc');
const { ETC_ITEMS } = require('./items/etc');
const { COMBAT_ABILITIES } = require('./abilities/combat_abs');
const { LIFE_ABILITIES } = require('./abilities/life_abs');
const { SPELLS } = require('./spells/spells');
const { MONSTERS } = require('./monsters/monsters');
const { MAPS } = require('./maps/maps');

// 모든 아이템을 하나의 객체로 통합 (ID로 바로 접근 가능)
const ALL_ITEMS = { ...WEAPONS, ...ARMORS, ...ACCESSORIES, ...ETC_ITEMS };

// 모든 어빌리티를 하나의 객체로 통합
const ALL_ABILITIES = { ...COMBAT_ABILITIES, ...LIFE_ABILITIES };

module.exports = {
  // 밸런스
  ABILITY_COUNT_TABLE,
  GRADE_SYSTEM,
  INITIAL_STATS,
  STAT_FORMULAS,
  JOB_POINT_SYSTEM,
  COMBAT_BALANCE,
  // 직업
  JOBS,
  // 아이템 (개별)
  WEAPONS,
  ARMORS,
  ACCESSORIES,
  ETC_ITEMS,
  // 아이템 (통합)
  ALL_ITEMS,
  // 어빌리티
  COMBAT_ABILITIES,
  LIFE_ABILITIES,
  ALL_ABILITIES,
  // 스펠
  SPELLS,
  // 몬스터
  MONSTERS,
  // 맵
  MAPS,
};
