const { ABILITY_COUNT_TABLE, GRADE_SYSTEM, INITIAL_STATS, STAT_FORMULAS, JOB_POINT_SYSTEM, COMBAT_BALANCE } = require('./balance');
const { JOBS, calculateStatBonus, checkJobChangeConditions } = require('./jobs');
const { WEAPONS } = require('./items/weapons');
const { ARMORS } = require('./items/armors');
const { ACCESSORIES } = require('./items/acc');
const { ETC_ITEMS } = require('./items/etc');
const { COMBAT_ABILITIES } = require('./abilities/combat_abs');
const { LIFE_ABILITIES } = require('./abilities/life_abs');
const { MAGIC_ABILITIES } = require('./abilities/magic_abs');
const { SPELLS } = require('./spells/spells');
const { MONSTERS } = require('./monsters/monsters');
const { MAPS } = require('./maps/maps');

const ALL_ITEMS = { ...WEAPONS, ...ARMORS, ...ACCESSORIES, ...ETC_ITEMS };

const ALL_ABILITIES = { ...COMBAT_ABILITIES, ...LIFE_ABILITIES, ...MAGIC_ABILITIES };

module.exports = {
  ABILITY_COUNT_TABLE,
  GRADE_SYSTEM,
  INITIAL_STATS,
  STAT_FORMULAS,
  JOB_POINT_SYSTEM,
  COMBAT_BALANCE,
  JOBS,
  calculateStatBonus,
  checkJobChangeConditions,
  WEAPONS,
  ARMORS,
  ACCESSORIES,
  ETC_ITEMS,
  ALL_ITEMS,
  COMBAT_ABILITIES,
  LIFE_ABILITIES,
  MAGIC_ABILITIES,
  ALL_ABILITIES,
  SPELLS,
  MONSTERS,
  MAPS,
};
