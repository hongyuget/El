const MAGIC_ABILITIES = {
  elMagic: {
    id: 'elMagic', name: '엘', category: 'magic',
    description: '엘 신의 마법. 빛의 힘을 다룹니다.',
    effectPerLevel: { magicDamage: 0.4, healPower: 0.2 },
  },
  danuMagic: {
    id: 'danuMagic', name: '다뉴', category: 'magic',
    description: '다뉴 신의 마법. 물의 힘을 다룹니다.',
    effectPerLevel: { magicDamage: 0.4, mr: 0.1 },
  },
  mahaMagic: {
    id: 'mahaMagic', name: '마하', category: 'magic',
    description: '마하 신의 마법. 바람의 힘을 다룹니다.',
    effectPerLevel: { magicDamage: 0.45 },
  },
  brigidMagic: {
    id: 'brigidMagic', name: '브리깃드', category: 'magic',
    description: '브리깃드 신의 마법. 불의 힘을 다룹니다.',
    effectPerLevel: { magicDamage: 0.5 },
  },
  brakiMagic: {
    id: 'brakiMagic', name: '브라키', category: 'magic',
    description: '브라키 신의 마법. 대지의 힘을 다룹니다.',
    effectPerLevel: { magicDamage: 0.4, ac: 0.1 },
  },
  tesMagic: {
    id: 'tesMagic', name: '테스', category: 'magic',
    description: '테스 신의 마법. 어둠의 힘을 다룹니다.',
    effectPerLevel: { magicDamage: 0.5, critRate: 0.05 },
  },
  lightArmor: {
    id: 'lightArmor', name: '빛의갑옷', category: 'spell',
    description: '빛의 보호막으로 방어력을 높이는 마법.',
    effectPerLevel: { ac: 0.4 },
  },
  fearProtection: {
    id: 'fearProtection', name: '공포보호', category: 'spell',
    description: '공포 상태이상을 방어하는 보호 마법.',
    effectPerLevel: { mr: 0.3 },
  },
  waterArmor: {
    id: 'waterArmor', name: '물의갑옷', category: 'spell',
    description: '물의 보호막으로 마법 저항을 높이는 마법.',
    effectPerLevel: { mr: 0.4 },
  },
  slowDown: {
    id: 'slowDown', name: '감속', category: 'spell',
    description: '적의 이동속도와 공격속도를 낮추는 마법.',
    effectPerLevel: { debuffPower: 0.3 },
  },
  lightning: {
    id: 'lightning', name: '번개', category: 'spell',
    description: '번개를 내리쳐 적에게 큰 피해를 주는 마법.',
    effectPerLevel: { magicDamage: 0.6 },
  },
  curse: {
    id: 'curse', name: '저주', category: 'spell',
    description: '적에게 저주를 걸어 능력치를 낮추는 마법.',
    effectPerLevel: { debuffPower: 0.4 },
  },
  stoneSkin: {
    id: 'stoneSkin', name: '스톤스킨', category: 'spell',
    description: '피부를 돌처럼 단단하게 만드는 방어 마법.',
    effectPerLevel: { ac: 0.5 },
  },
  brel: {
    id: 'brel', name: '브렐', category: 'spell',
    description: '탐색가 전용 보조 마법. 탐색 능력을 강화합니다.',
    effectPerLevel: { findHidden: 0.3 },
  },
  brema: {
    id: 'brema', name: '브레마', category: 'spell',
    description: '탐색가 전용 보조 마법. 이동 능력을 강화합니다.',
    effectPerLevel: { moveSpeed: 0.3 },
  },
  elimedium: {
    id: 'elimedium', name: '엘리메듐', category: 'spell',
    description: '탐색가 전용 원소 마법. 원소의 힘을 빌립니다.',
    effectPerLevel: { magicDamage: 0.3, findHidden: 0.1 },
  },
  elSong: {
    id: 'elSong', name: '엘의노래', category: 'song',
    description: '엘 신을 찬양하는 노래. 아군의 빛 속성을 강화합니다.',
    effectPerLevel: { buffPower: 0.3, healPower: 0.1 },
  },
  danuSong: {
    id: 'danuSong', name: '다뉴의노래', category: 'song',
    description: '다뉴 신을 찬양하는 노래. 아군의 물 속성을 강화합니다.',
    effectPerLevel: { buffPower: 0.3, mr: 0.1 },
  },
  tesSong: {
    id: 'tesSong', name: '테스의노래', category: 'song',
    description: '테스 신을 찬양하는 노래. 아군의 어둠 속성을 강화합니다.',
    effectPerLevel: { buffPower: 0.3, critRate: 0.05 },
  },
  brigidSong: {
    id: 'brigidSong', name: '브리깃드의노래', category: 'song',
    description: '브리깃드 신을 찬양하는 노래. 아군의 불 속성을 강화합니다.',
    effectPerLevel: { buffPower: 0.3, physicalDamage: 0.1 },
  },
  brakiSong: {
    id: 'brakiSong', name: '브라키의노래', category: 'song',
    description: '브라키 신을 찬양하는 노래. 아군의 대지 속성을 강화합니다.',
    effectPerLevel: { buffPower: 0.3, ac: 0.1 },
  },
  mahaSong: {
    id: 'mahaSong', name: '마하의노래', category: 'song',
    description: '마하 신을 찬양하는 노래. 아군의 바람 속성을 강화합니다.',
    effectPerLevel: { buffPower: 0.3, evasion: 0.1 },
  },
  summonEl: {
    id: 'summonEl', name: '정령소환(엘)', category: 'summon',
    description: '엘의 정령을 소환합니다. 정령술사 전용.',
    effectPerLevel: { magicDamage: 0.5, healPower: 0.3 },
  },
  summonBrigid: {
    id: 'summonBrigid', name: '정령소환(브리깃드)', category: 'summon',
    description: '브리깃드의 정령을 소환합니다. 정령술사 전용.',
    effectPerLevel: { magicDamage: 0.6 },
  },
  summonDanu: {
    id: 'summonDanu', name: '정령소환(다뉴)', category: 'summon',
    description: '다뉴의 정령을 소환합니다. 정령술사 전용.',
    effectPerLevel: { magicDamage: 0.5, mr: 0.2 },
  },
  summonBraki: {
    id: 'summonBraki', name: '정령소환(브라키)', category: 'summon',
    description: '브라키의 정령을 소환합니다. 정령술사 전용.',
    effectPerLevel: { magicDamage: 0.5, ac: 0.2 },
  },
  summonMaha: {
    id: 'summonMaha', name: '정령소환(마하)', category: 'summon',
    description: '마하의 정령을 소환합니다. 정령술사 전용.',
    effectPerLevel: { magicDamage: 0.55 },
  },
  summonTes: {
    id: 'summonTes', name: '정령소환(테스)', category: 'summon',
    description: '테스의 정령을 소환합니다. 정령술사 전용.',
    effectPerLevel: { magicDamage: 0.6, critRate: 0.1 },
  },
};

module.exports = { MAGIC_ABILITIES };
