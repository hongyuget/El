// ============================================================
// socket.js - Socket.io 클라이언트 통신 모듈
// ============================================================
// 서버와의 모든 소켓 통신을 담당합니다.
// 각 함수는 콜백 패턴으로 서버 응답을 처리합니다.
// ============================================================

const GameSocket = {
  socket: null,

  // --- 소켓 연결 초기화 ---
  init: function() {
    this.socket = io();

    // 서버 이벤트 리스너 등록
    this.socket.on('connect', function() {
      console.log('[소켓] 서버 연결 성공');
    });

    this.socket.on('disconnect', function() {
      console.log('[소켓] 서버 연결 끊김');
      GameUI.showToast('서버 연결이 끊어졌습니다.', 'error');
    });

    // 전투 로그 수신
    this.socket.on('combatLog', function(logs) {
      for (var i = 0; i < logs.length; i++) {
        GameState.addCombatLog(logs[i]);
      }
      GameUI.renderCombatLog();
    });

    // 전투 업데이트 (매 턴)
    this.socket.on('combatUpdate', function(data) {
      GameState.updatePlayer(data.player);
      GameUI.updateTopBar();
      GameUI.renderCombatScreen(data.monster);
    });

    // 전투 종료
    this.socket.on('combatEnd', function(data) {
      GameState.updatePlayer(data.player);
      if (data.victory) {
        GameState.addCombatLog({ type: 'system', message: '--- 전투 승리! ---' });
        GameState.addCombatLog({ type: 'drop', message: '+' + data.goldGained + ' 골드' });
        if (data.dropMessages) {
          for (var i = 0; i < data.dropMessages.length; i++) {
            GameState.addCombatLog({ type: 'drop', message: data.dropMessages[i] });
          }
        }
        if (data.abilityMessages) {
          for (var j = 0; j < data.abilityMessages.length; j++) {
            GameState.addCombatLog({ type: 'stat', message: data.abilityMessages[j] });
          }
        }
      } else {
        GameState.addCombatLog({ type: 'death', message: '--- 전투 패배... ---' });
        if (data.goldLoss) {
          GameState.addCombatLog({ type: 'death', message: '-' + data.goldLoss + ' 골드 손실' });
        }
      }
      GameUI.renderCombatLog();
      GameUI.updateTopBar();

      // 전투 종료 후 화면 갱신
      if (data.player.currentArea) {
        GameUI.renderExploreArea();
      } else {
        GameState.currentTab = 'town';
        GameUI.renderTab('town');
      }
    });

    // HP/MP 자연 회복
    this.socket.on('regenTick', function(data) {
      if (GameState.player) {
        GameState.player.hp = data.hp;
        GameState.player.maxHp = data.maxHp;
        GameState.player.mp = data.mp;
        GameState.player.maxMp = data.maxMp;
        GameUI.updateTopBar();
      }
    });
  },

  // --- 게임 데이터 로드 (REST API) ---
  loadGameData: function(callback) {
    var xhr = new XMLHttpRequest();
    xhr.open('GET', '/api/gamedata', true);
    xhr.onload = function() {
      if (xhr.status === 200) {
        GameState.gameData = JSON.parse(xhr.responseText);
        if (callback) callback(true);
      } else {
        if (callback) callback(false);
      }
    };
    xhr.onerror = function() {
      if (callback) callback(false);
    };
    xhr.send();
  },

  // --- 회원가입 ---
  register: function(username, password, callback) {
    this.socket.emit('register', { username: username, password: password }, callback);
  },

  // --- 로그인 ---
  login: function(username, password, callback) {
    this.socket.emit('login', { username: username, password: password }, callback);
  },

  // --- 플레이어 데이터 요청 ---
  getPlayer: function(callback) {
    this.socket.emit('getPlayer', callback);
  },

  // --- 지역 진입 ---
  enterArea: function(areaId, callback) {
    this.socket.emit('enterArea', { areaId: areaId }, callback);
  },

  // --- 지역 떠나기 ---
  leaveArea: function(callback) {
    this.socket.emit('leaveArea', callback);
  },

  // --- 이동 ---
  move: function(direction, callback) {
    this.socket.emit('move', { direction: direction }, callback);
  },

  // --- 전투 시작 ---
  startCombat: function(monsterId, callback) {
    this.socket.emit('startCombat', { monsterId: monsterId }, callback);
  },

  // --- 도망 ---
  fleeCombat: function(callback) {
    this.socket.emit('fleeCombat', callback);
  },

  // --- 장비 장착 ---
  equipItem: function(index, callback) {
    this.socket.emit('equipItem', { index: index }, callback);
  },

  // --- 장비 해제 ---
  unequipItem: function(slot, callback) {
    this.socket.emit('unequipItem', { slot: slot }, callback);
  },

  // --- 아이템 사용 ---
  useItem: function(index, callback) {
    this.socket.emit('useItem', { index: index }, callback);
  },

  // --- 상점 구매 ---
  buyItem: function(itemId, quantity, callback) {
    this.socket.emit('buyItem', { itemId: itemId, quantity: quantity }, callback);
  },

  // --- 상점 판매 ---
  sellItem: function(index, quantity, callback) {
    this.socket.emit('sellItem', { index: index, quantity: quantity }, callback);
  },

  // --- 여관 ---
  restAtInn: function(callback) {
    this.socket.emit('restAtInn', callback);
  },

  // --- 아이템 강화 ---
  enhanceItem: function(index, callback) {
    this.socket.emit('enhanceItem', { index: index }, callback);
  },

  // --- 환생 ---
  reincarnate: function(abilityId, callback) {
    this.socket.emit('reincarnate', { abilityId: abilityId }, callback);
  },
};
