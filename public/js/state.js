// ============================================================
// state.js - 클라이언트 측 게임 상태 관리
// ============================================================
// 서버에서 받은 플레이어 데이터와 게임 데이터를 저장합니다.
// 모든 상태는 이 객체를 통해 접근합니다.
// ============================================================

const GameState = {
  // --- 플레이어 데이터 (서버에서 수신) ---
  player: null,

  // --- 게임 데이터 (아이템, 몬스터 등 정적 데이터) ---
  gameData: null,

  // --- UI 상태 ---
  currentTab: 'town',        // 현재 활성 탭
  currentSubScreen: null,    // 하위 화면 (shop, inn, enhance 등)
  isLoggedIn: false,          // 로그인 여부
  selectedInvIndex: null,     // 선택된 인벤토리 인덱스
  combatLogs: [],             // 전투 로그 배열

  // --- 상태 업데이트 ---
  updatePlayer: function(playerData) {
    this.player = playerData;
  },

  // --- 전투 로그 추가 ---
  addCombatLog: function(logEntry) {
    this.combatLogs.push(logEntry);
    // 최대 100개 유지
    if (this.combatLogs.length > 100) {
      this.combatLogs = this.combatLogs.slice(-100);
    }
  },

  // --- 전투 로그 초기화 ---
  clearCombatLogs: function() {
    this.combatLogs = [];
  },

  // --- 아이템 정보 조회 ---
  getItemInfo: function(itemId) {
    if (!this.gameData || !this.gameData.items) return null;
    return this.gameData.items[itemId] || null;
  },

  // --- 어빌리티 정보 조회 ---
  getAbilityInfo: function(abilityId) {
    if (!this.gameData || !this.gameData.abilities) return null;
    return this.gameData.abilities[abilityId] || null;
  },

  // --- 직업 정보 조회 ---
  getJobInfo: function(jobId) {
    if (!this.gameData || !this.gameData.jobs) return null;
    return this.gameData.jobs[jobId] || null;
  },

  // --- 몬스터 정보 조회 ---
  getMonsterInfo: function(monsterId) {
    if (!this.gameData || !this.gameData.monsters) return null;
    return this.gameData.monsters[monsterId] || null;
  },

  // --- 맵 정보 조회 ---
  getMapInfo: function(mapId) {
    if (!this.gameData || !this.gameData.maps) return null;
    return this.gameData.maps[mapId] || null;
  },
};
