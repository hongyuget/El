// ============================================================
// renderer.js - UI 렌더링 엔진
// ============================================================
// 각 화면(탭)의 HTML을 동적으로 생성하고 DOM에 삽입합니다.
// SPA 방식으로 화면을 전환합니다.
// ============================================================

var GameUI = {
  // --- 토스트 알림 ---
  showToast: function(message, type) {
    var existing = document.querySelector('.toast');
    if (existing) existing.remove();

    var toast = document.createElement('div');
    toast.className = 'toast' + (type ? ' toast-' + type : '');
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(function() {
      if (toast.parentNode) toast.remove();
    }, 2500);
  },

  // --- 화면 전환 ---
  showScreen: function(screenId) {
    var screens = document.querySelectorAll('.screen');
    for (var i = 0; i < screens.length; i++) {
      screens[i].classList.remove('active');
    }
    var target = document.getElementById(screenId);
    if (target) target.classList.add('active');
  },

  // --- 상단 바 업데이트 ---
  updateTopBar: function() {
    var p = GameState.player;
    if (!p) return;

    document.getElementById('top-username').textContent = p.username;
    var jobInfo = GameState.getJobInfo(p.job);
    document.getElementById('top-job').textContent = jobInfo ? jobInfo.name : '초보자';
    document.getElementById('top-level').textContent = 'Lv.' + p.level;

    // HP 바
    var hpPct = p.maxHp > 0 ? (p.hp / p.maxHp * 100) : 0;
    document.getElementById('hp-bar').style.width = hpPct + '%';
    document.getElementById('hp-text').textContent = p.hp + '/' + p.maxHp;

    // MP 바
    var mpPct = p.maxMp > 0 ? (p.mp / p.maxMp * 100) : 0;
    document.getElementById('mp-bar').style.width = mpPct + '%';
    document.getElementById('mp-text').textContent = p.mp + '/' + p.maxMp;

    // 골드
    document.getElementById('gold-text').textContent = p.gold.toLocaleString();
  },

  // --- 탭 렌더링 ---
  renderTab: function(tabId) {
    GameState.currentTab = tabId;
    GameState.currentSubScreen = null;
    var content = document.getElementById('content-area');

    // 네비게이션 활성 표시
    var navBtns = document.querySelectorAll('.nav-btn');
    for (var i = 0; i < navBtns.length; i++) {
      navBtns[i].classList.toggle('active', navBtns[i].getAttribute('data-tab') === tabId);
    }

    if (tabId === 'status') {
      this.openStatusMenu();
      return;
    }

    switch (tabId) {
      case 'town': this.renderTown(content); break;
      case 'explore': this.renderExplore(content); break;
      case 'inventory': this.renderInventory(content); break;
      case 'abilities': this.renderAbilities(content); break;
      case 'enhance': this.renderEnhance(content); break;
      case 'craft': this.renderCraft(content); break;
      case 'guild': this.renderGuild(content); break;
    }
  },

  // ============================================================
  // 마을 화면
  // ============================================================
  renderTown: function(container) {
    var html = '';
    html += '<div class="section-title">마을</div>';
    html += '<div class="town-grid">';
    html += '<button class="town-btn" onclick="GameUI.openShop()">';
    html += '  <span class="town-icon">W</span>';
    html += '  <span class="town-label">무기 상점</span>';
    html += '</button>';
    html += '<button class="town-btn" onclick="GameUI.openArmorShop()">';
    html += '  <span class="town-icon">A</span>';
    html += '  <span class="town-label">방어구 상점</span>';
    html += '</button>';
    html += '<button class="town-btn" onclick="GameUI.openPotionShop()">';
    html += '  <span class="town-icon">P</span>';
    html += '  <span class="town-label">물약 상점</span>';
    html += '</button>';
    html += '<button class="town-btn" onclick="GameUI.openInn()">';
    html += '  <span class="town-icon">I</span>';
    html += '  <span class="town-label">여관</span>';
    html += '</button>';
    html += '</div>';
    container.innerHTML = html;
  },

  // --- 무기 상점 ---
  openShop: function() {
    GameState.currentSubScreen = 'weaponShop';
    var content = document.getElementById('content-area');
    var items = GameState.gameData.items;
    var html = '';
    html += '<div class="flex justify-between items-center mb-8">';
    html += '  <div class="section-title" style="margin:0">무기 상점</div>';
    html += '  <button class="btn btn-sm btn-secondary" onclick="GameUI.renderTab(\'town\')">돌아가기</button>';
    html += '</div>';
    html += '<div class="card">';

    for (var id in items) {
      var item = items[id];
      if (item.type !== 'weapon' || !item.price) continue;
      html += '<div class="shop-item" onclick="GameUI.confirmBuy(\'' + id + '\')">';
      html += '  <div class="shop-item-icon">' + (item.icon || 'W') + '</div>';
      html += '  <div class="shop-item-info">';
      html += '    <div class="shop-item-name">' + item.name + '</div>';
      html += '    <div class="shop-item-desc">DMG ' + (item.damage || 0) + ' | ' + (item.description || '') + '</div>';
      html += '  </div>';
      html += '  <div class="shop-item-price">' + item.price + 'G</div>';
      html += '</div>';
    }

    html += '</div>';
    content.innerHTML = html;
  },

  // --- 방어구 상점 ---
  openArmorShop: function() {
    GameState.currentSubScreen = 'armorShop';
    var content = document.getElementById('content-area');
    var items = GameState.gameData.items;
    var html = '';
    html += '<div class="flex justify-between items-center mb-8">';
    html += '  <div class="section-title" style="margin:0">방어구 상점</div>';
    html += '  <button class="btn btn-sm btn-secondary" onclick="GameUI.renderTab(\'town\')">돌아가기</button>';
    html += '</div>';
    html += '<div class="card">';

    for (var id in items) {
      var item = items[id];
      if ((item.type !== 'armor' && item.type !== 'accessory') || !item.price) continue;
      html += '<div class="shop-item" onclick="GameUI.confirmBuy(\'' + id + '\')">';
      html += '  <div class="shop-item-icon">' + (item.icon || 'A') + '</div>';
      html += '  <div class="shop-item-info">';
      html += '    <div class="shop-item-name">' + item.name + '</div>';
      html += '    <div class="shop-item-desc">AC ' + (item.ac || 0) + ' MR ' + (item.mr || 0) + '</div>';
      html += '  </div>';
      html += '  <div class="shop-item-price">' + item.price + 'G</div>';
      html += '</div>';
    }

    html += '</div>';
    content.innerHTML = html;
  },

  // --- 물약 상점 ---
  openPotionShop: function() {
    GameState.currentSubScreen = 'potionShop';
    var content = document.getElementById('content-area');
    var items = GameState.gameData.items;
    var html = '';
    html += '<div class="flex justify-between items-center mb-8">';
    html += '  <div class="section-title" style="margin:0">물약 상점</div>';
    html += '  <button class="btn btn-sm btn-secondary" onclick="GameUI.renderTab(\'town\')">돌아가기</button>';
    html += '</div>';
    html += '<div class="card">';

    for (var id in items) {
      var item = items[id];
      if (item.type !== 'consumable' || !item.price) continue;
      html += '<div class="shop-item" onclick="GameUI.confirmBuy(\'' + id + '\')">';
      html += '  <div class="shop-item-icon">' + (item.icon || 'P') + '</div>';
      html += '  <div class="shop-item-info">';
      html += '    <div class="shop-item-name">' + item.name + '</div>';
      html += '    <div class="shop-item-desc">' + (item.description || '') + '</div>';
      html += '  </div>';
      html += '  <div class="shop-item-price">' + item.price + 'G</div>';
      html += '</div>';
    }

    html += '</div>';
    content.innerHTML = html;
  },

  // --- 구매 확인 ---
  confirmBuy: function(itemId) {
    var item = GameState.getItemInfo(itemId);
    if (!item) return;
    if (confirm(item.name + '을(를) 구매하시겠습니까? (' + item.price + 'G)')) {
      GameSocket.buyItem(itemId, 1, function(result) {
        GameUI.showToast(result.message, result.success ? 'success' : 'error');
        if (result.success && result.player) {
          GameState.updatePlayer(result.player);
          GameUI.updateTopBar();
        }
      });
    }
  },

  // --- 여관 ---
  openInn: function() {
    var cost = Math.max(10, (GameState.player ? GameState.player.level : 0) * 2);
    if (confirm('여관에서 휴식하시겠습니까? (' + cost + 'G)\nHP/MP가 완전 회복됩니다.')) {
      GameSocket.restAtInn(function(result) {
        GameUI.showToast(result.message, result.success ? 'success' : 'error');
        if (result.success && result.player) {
          GameState.updatePlayer(result.player);
          GameUI.updateTopBar();
        }
      });
    }
  },

  // ============================================================
  // 탐험 화면
  // ============================================================
  renderExplore: function(container) {
    var p = GameState.player;
    if (!p) return;

    if (p.currentArea) {
      this.renderExploreArea();
      return;
    }

    var maps = GameState.gameData.maps;
    var continents = [
      { id: 'rolancia', name: '로랜시아', icon: 'R', levelRange: 'Lv.1~60', desc: '초보자 대륙' },
      { id: 'epiloria', name: '에필로리아', icon: 'E', levelRange: 'Lv.10~75', desc: '중급 대륙' },
      { id: 'sernnica', name: '세르니카', icon: 'S', levelRange: 'Lv.20~95', desc: '고급 대륙' },
      { id: 'cronosis', name: '크로노시스', icon: 'C', levelRange: 'Lv.40~95', desc: '사막 대륙' },
      { id: 'popresne', name: '포프레스네', icon: 'P', levelRange: 'Lv.55~100', desc: '최고급 대륙' },
      { id: 'gathering', name: '생활/채집', icon: 'L', levelRange: 'Lv.1~99', desc: '채집 지역' },
    ];

    var continentMaps = {};
    for (var id in maps) {
      var map = maps[id];
      var cKey = map.continent || 'gathering';
      if (cKey === '로랜시아') cKey = 'rolancia';
      else if (cKey === '에필로리아') cKey = 'epiloria';
      else if (cKey === '세르니카') cKey = 'sernnica';
      else if (cKey === '크로노시스') cKey = 'cronosis';
      else if (cKey === '포프레스네') cKey = 'popresne';
      else if (!map.continent) cKey = 'gathering';
      if (!continentMaps[cKey]) continentMaps[cKey] = [];
      continentMaps[cKey].push({ id: id, map: map });
    }

    var html = '';
    html += '<div class="section-title">전투 / 생활</div>';

    for (var ci = 0; ci < continents.length; ci++) {
      var c = continents[ci];
      var mapList = continentMaps[c.id] || [];
      if (mapList.length === 0) continue;

      html += '<div class="continent-header" onclick="GameUI.toggleContinent(\'' + c.id + '\')" id="continent-' + c.id + '">';
      html += '  <div class="continent-icon">' + c.icon + '</div>';
      html += '  <div class="continent-name">' + c.name + ' <span style="font-size:11px;color:var(--text-dim);font-weight:400">(' + mapList.length + ')</span></div>';
      html += '  <div class="continent-level">' + c.levelRange + '</div>';
      html += '  <div class="continent-arrow">v</div>';
      html += '</div>';

      html += '<div class="continent-maps" id="continent-maps-' + c.id + '">';
      for (var mi = 0; mi < mapList.length; mi++) {
        var m = mapList[mi];
        var typeLabel = m.map.type === 'combat' ? '전투' : '채집';
        html += '<div class="area-card" onclick="GameUI.enterArea(\'' + m.id + '\')">';
        html += '  <div class="area-icon">' + (m.map.icon || 'M') + '</div>';
        html += '  <div class="area-info">';
        html += '    <div class="area-name">' + m.map.name + '</div>';
        html += '    <div class="area-desc">' + (m.map.description || '') + '</div>';
        html += '    <div class="area-level">Lv.' + m.map.levelRange[0] + ' ~ ' + m.map.levelRange[1] + ' | ' + typeLabel + '</div>';
        html += '  </div>';
        html += '</div>';
      }
      html += '</div>';
    }

    container.innerHTML = html;
  },

  toggleContinent: function(continentId) {
    var header = document.getElementById('continent-' + continentId);
    var maps = document.getElementById('continent-maps-' + continentId);
    if (!header || !maps) return;
    header.classList.toggle('open');
    maps.classList.toggle('open');
  },

  // --- 지역 진입 ---
  enterArea: function(areaId) {
    GameSocket.enterArea(areaId, function(result) {
      if (result.success) {
        GameState.updatePlayer(result.player);
        GameUI.showToast(result.message, 'success');
        GameUI.renderExploreArea();
      } else {
        GameUI.showToast(result.message, 'error');
      }
    });
  },

  // --- 지역 내부 화면 (그리드 + 방향키 + 몬스터 목록) ---
  renderExploreArea: function() {
    var p = GameState.player;
    if (!p || !p.currentArea) return;

    var content = document.getElementById('content-area');
    var mapData = GameState.getMapInfo(p.currentArea);
    if (!mapData) {
      p.currentArea = null;
      p.position = null;
      p.inCombat = false;
      p.combatTarget = null;
      GameSocket.leaveArea(function() {});
      GameUI.renderExplore(content);
      return;
    }

    var html = '';
    html += '<div class="flex justify-between items-center mb-8">';
    html += '  <div class="section-title" style="margin:0">' + mapData.name + '</div>';
    html += '  <button class="btn btn-sm btn-danger" onclick="GameUI.leaveArea()">떠나기</button>';
    html += '</div>';

    // 전투 중이면 전투 화면 표시
    if (p.inCombat && p.combatTarget) {
      this.renderCombatInArea(content, p.combatTarget);
      return;
    }

    // 그리드 맵
    html += '<div class="grid-container">';
    for (var y = 0; y < mapData.gridSize; y++) {
      html += '<div class="grid-row">';
      for (var x = 0; x < mapData.gridSize; x++) {
        var isPlayer = (p.position && p.position.x === x && p.position.y === y);
        var cellClass = 'grid-cell' + (isPlayer ? ' player-cell' : '');
        var cellContent = isPlayer ? '@' : '.';
        html += '<div class="' + cellClass + '">' + cellContent + '</div>';
      }
      html += '</div>';
    }
    html += '</div>';

    // 방향키
    html += '<div class="dpad-container">';
    html += '  <button class="dpad-btn" data-dir="up" onclick="GameUI.movePlayer(\'up\')">^</button>';
    html += '  <button class="dpad-btn" data-dir="left" onclick="GameUI.movePlayer(\'left\')">&lt;</button>';
    html += '  <button class="dpad-btn" data-dir="right" onclick="GameUI.movePlayer(\'right\')">&gt;</button>';
    html += '  <button class="dpad-btn" data-dir="down" onclick="GameUI.movePlayer(\'down\')">v</button>';
    html += '</div>';

    // 출현 몬스터 목록
    if (mapData.type === 'combat') {
      html += '<div class="section-title">출현 몬스터</div>';
      for (var i = 0; i < mapData.monsters.length; i++) {
        var mId = mapData.monsters[i];
        var mon = GameState.getMonsterInfo(mId);
        if (!mon) continue;
        html += '<div class="area-card" onclick="GameUI.startCombat(\'' + mId + '\')">';
        html += '  <div class="area-icon" style="background:rgba(255,64,96,0.1);color:var(--accent-red)">' + (mon.icon || 'M') + '</div>';
        html += '  <div class="area-info">';
        html += '    <div class="area-name">' + mon.name + (mon.isBoss ? ' [BOSS]' : '') + '</div>';
        html += '    <div class="area-desc">' + (mon.description || '') + '</div>';
        html += '    <div class="area-level">Lv.' + mon.level + ' | HP ' + mon.hp + ' | EXP ' + mon.exp + '</div>';
        html += '  </div>';
        html += '</div>';
      }
    }

    content.innerHTML = html;
  },

  // --- 전투 화면 (지역 내부) ---
  renderCombatInArea: function(container, monster) {
    var html = '';
    html += '<div class="flex justify-between items-center mb-8">';
    html += '  <div class="section-title" style="margin:0">전투 중!</div>';
    html += '</div>';

    html += '<div class="combat-area">';
    html += '  <div class="monster-display">';
    html += '    <div class="monster-icon-big">' + (monster.icon || 'M') + '</div>';
    html += '    <div class="monster-name-big">' + monster.name + '</div>';
    html += '    <div class="monster-level">Lv.' + monster.level + '</div>';

    var monHp = monster.currentHp !== undefined ? monster.currentHp : monster.hp;
    var monMaxHp = monster.hp;
    var hpPct = monMaxHp > 0 ? (Math.max(0, monHp) / monMaxHp * 100) : 0;

    html += '    <div class="monster-hp-bar">';
    html += '      <div class="monster-hp-track"><div class="monster-hp-fill" style="width:' + hpPct + '%"></div></div>';
    html += '      <div class="monster-hp-text">' + Math.max(0, monHp) + ' / ' + monMaxHp + '</div>';
    html += '    </div>';
    html += '  </div>';

    html += '  <div class="combat-actions">';
    html += '    <button class="btn btn-danger" onclick="GameUI.fleeCombat()">도망</button>';
    html += '  </div>';
    html += '</div>';

    container.innerHTML = html;

    // 전투 로그 영역 표시
    document.getElementById('combat-log-area').classList.remove('hidden');
  },

  // --- 전투 화면 갱신 (서버 combatUpdate 이벤트에서 호출) ---
  renderCombatScreen: function(monster) {
    var p = GameState.player;
    if (!p || !p.inCombat) return;
    var content = document.getElementById('content-area');
    this.renderCombatInArea(content, monster);
  },

  // --- 전투 로그 렌더 ---
  renderCombatLog: function() {
    var logArea = document.getElementById('combat-log');
    if (!logArea) return;

    var html = '';
    for (var i = 0; i < GameState.combatLogs.length; i++) {
      var entry = GameState.combatLogs[i];
      var cls = 'log-' + (entry.type || 'hit');
      html += '<div class="' + cls + '">' + entry.message + '</div>';
    }
    logArea.innerHTML = html;
    logArea.scrollTop = logArea.scrollHeight;
  },

  // --- 이동 ---
  movePlayer: function(direction) {
    GameSocket.move(direction, function(result) {
      if (result.success) {
        GameState.updatePlayer(result.player);
        GameUI.renderExploreArea();
      } else {
        GameUI.showToast(result.message, 'error');
      }
    });
  },

  // --- 전투 시작 ---
  startCombat: function(monsterId) {
    GameState.clearCombatLogs();
    GameSocket.startCombat(monsterId, function(result) {
      if (result.success) {
        GameState.updatePlayer(result.player);
        GameUI.updateTopBar();
        GameUI.renderExploreArea();
        document.getElementById('combat-log-area').classList.remove('hidden');
      } else {
        GameUI.showToast(result.message, 'error');
      }
    });
  },

  // --- 도망 ---
  fleeCombat: function() {
    GameSocket.fleeCombat(function(result) {
      GameState.updatePlayer(result.player);
      GameUI.updateTopBar();
      GameUI.showToast(result.message, 'success');
      document.getElementById('combat-log-area').classList.add('hidden');
      GameUI.renderExploreArea();
    });
  },

  // --- 지역 떠나기 ---
  leaveArea: function() {
    GameSocket.leaveArea(function(result) {
      GameState.updatePlayer(result.player);
      GameUI.updateTopBar();
      GameUI.showToast(result.message, 'success');
      document.getElementById('combat-log-area').classList.add('hidden');
      GameUI.renderTab('explore');
    });
  },

  // ============================================================
  // 인벤토리 화면
  // ============================================================
  renderInventory: function(container) {
    var p = GameState.player;
    if (!p) return;

    var html = '';

    // 장비 슬롯
    html += '<div class="section-title">장비</div>';
    html += '<div class="equip-grid">';
    var slots = [
      { key: 'weapon', label: '무기' },
      { key: 'helmet', label: '투구' },
      { key: 'body', label: '갑옷' },
      { key: 'gloves', label: '장갑' },
      { key: 'boots', label: '신발' },
      { key: 'shield', label: '방패' },
      { key: 'ring', label: '반지' },
      { key: 'necklace', label: '목걸이' },
    ];

    for (var i = 0; i < slots.length; i++) {
      var s = slots[i];
      var equipped = p.equipment[s.key];
      var itemInfo = equipped ? GameState.getItemInfo(equipped) : null;
      var itemName = itemInfo ? itemInfo.name : '없음';
      var itemClass = itemInfo ? 'equip-slot-item' : 'equip-slot-item equip-slot-empty';

      html += '<div class="equip-slot" onclick="GameUI.onEquipSlotClick(\'' + s.key + '\')">';
      html += '  <span class="equip-slot-label">' + s.label + '</span>';
      html += '  <span class="' + itemClass + '">' + itemName + '</span>';
      html += '</div>';
    }
    html += '</div>';

    // 인벤토리 목록
    html += '<div class="section-title">가방 (' + p.inventory.length + ')</div>';

    if (p.inventory.length === 0) {
      html += '<div class="empty-state">가방이 비어있습니다.</div>';
    } else {
      for (var j = 0; j < p.inventory.length; j++) {
        var inv = p.inventory[j];
        var item = GameState.getItemInfo(inv.itemId);
        if (!item) continue;

        var enhanceText = inv.enhance ? ' +' + inv.enhance : '';
        html += '<div class="inv-item" onclick="GameUI.onInventoryClick(' + j + ')">';
        html += '  <div class="inv-item-icon">' + (item.icon || '?') + '</div>';
        html += '  <div class="inv-item-info">';
        html += '    <div class="inv-item-name">' + item.name + enhanceText + '</div>';
        html += '    <div class="inv-item-detail">' + this.getItemStatText(item) + '</div>';
        html += '  </div>';
        html += '  <div class="inv-item-qty">x' + inv.quantity + '</div>';
        html += '</div>';
      }
    }

    container.innerHTML = html;
  },

  // --- 아이템 스탯 텍스트 ---
  getItemStatText: function(item) {
    var parts = [];
    if (item.damage) parts.push('DMG ' + item.damage);
    if (item.ac) parts.push('AC ' + item.ac);
    if (item.mr) parts.push('MR ' + item.mr);
    if (item.magicDamage) parts.push('MDMG ' + item.magicDamage);
    if (item.effect) {
      if (item.effect.type === 'healHp') parts.push('HP +' + item.effect.value);
      if (item.effect.type === 'healMp') parts.push('MP +' + item.effect.value);
    }
    return parts.join(' | ') || item.description || '';
  },

  // --- 장비 슬롯 클릭 (해제) ---
  onEquipSlotClick: function(slot) {
    var p = GameState.player;
    if (!p || !p.equipment[slot]) return;

    var itemInfo = GameState.getItemInfo(p.equipment[slot]);
    var name = itemInfo ? itemInfo.name : slot;
    if (confirm(name + '을(를) 해제하시겠습니까?')) {
      GameSocket.unequipItem(slot, function(result) {
        GameUI.showToast(result.message, result.success ? 'success' : 'error');
        if (result.player) {
          GameState.updatePlayer(result.player);
          GameUI.updateTopBar();
          GameUI.renderTab('inventory');
        }
      });
    }
  },

  // --- 인벤토리 아이템 클릭 ---
  onInventoryClick: function(index) {
    var p = GameState.player;
    if (!p) return;
    var inv = p.inventory[index];
    if (!inv) return;
    var item = GameState.getItemInfo(inv.itemId);
    if (!item) return;

    var actions = [];
    if (item.type === 'weapon' || item.type === 'armor' || item.type === 'accessory') {
      actions.push('장착');
    }
    if (item.effect) {
      actions.push('사용');
    }
    actions.push('판매');
    actions.push('취소');

    var choice = prompt(
      item.name + '\n' +
      this.getItemStatText(item) + '\n\n' +
      '행동을 선택하세요:\n' +
      actions.map(function(a, i) { return (i + 1) + '. ' + a; }).join('\n')
    );

    var actionIdx = parseInt(choice) - 1;
    if (isNaN(actionIdx) || actionIdx < 0 || actionIdx >= actions.length) return;

    var selectedAction = actions[actionIdx];
    if (selectedAction === '장착') {
      GameSocket.equipItem(index, function(result) {
        GameUI.showToast(result.message, result.success ? 'success' : 'error');
        if (result.player) {
          GameState.updatePlayer(result.player);
          GameUI.updateTopBar();
          GameUI.renderTab('inventory');
        }
      });
    } else if (selectedAction === '사용') {
      GameSocket.useItem(index, function(result) {
        GameUI.showToast(result.message, result.success ? 'success' : 'error');
        if (result.player) {
          GameState.updatePlayer(result.player);
          GameUI.updateTopBar();
          GameUI.renderTab('inventory');
        }
      });
    } else if (selectedAction === '판매') {
      var sellPrice = item.sellPrice || Math.floor(item.price / 2);
      if (confirm(item.name + '을(를) 판매하시겠습니까? (' + sellPrice + 'G)')) {
        GameSocket.sellItem(index, 1, function(result) {
          GameUI.showToast(result.message, result.success ? 'success' : 'error');
          if (result.player) {
            GameState.updatePlayer(result.player);
            GameUI.updateTopBar();
            GameUI.renderTab('inventory');
          }
        });
      }
    }
  },

  // ============================================================
  // 어빌리티 화면
  // ============================================================
  renderAbilities: function(container) {
    var p = GameState.player;
    if (!p) return;

    var html = '';

    // 전투 어빌리티
    html += '<div class="section-title">전투 어빌리티</div>';
    var combatAbs = GameState.gameData.abilities;
    var hasAbility = false;

    for (var abId in p.abilities) {
      var playerAb = p.abilities[abId];
      var abInfo = GameState.getAbilityInfo(abId);
      if (!abInfo) continue;
      if (abInfo.category === 'life') continue;
      hasAbility = true;

      var level = playerAb.level || 0;
      var grade = playerAb.grade || 0;
      var pct = (level % 1) * 100;
      var wholeLevel = Math.floor(level);

      html += '<div class="ability-item">';
      html += '  <div class="ability-icon">' + (abInfo.icon || 'Ab') + '</div>';
      html += '  <div class="ability-info">';
      html += '    <div class="ability-name">' + abInfo.name + '</div>';
      html += '    <div class="ability-level">Lv.' + level.toFixed(2) + ' / 100.00</div>';
      html += '    <div class="ability-bar-track"><div class="ability-bar-fill" style="width:' + (level) + '%"></div></div>';
      html += '  </div>';

      if (grade > 0) {
        html += '  <div class="ability-grade">G' + grade + '</div>';
      }

      if (level >= 100) {
        html += '  <button class="btn btn-sm btn-gold" onclick="GameUI.reincarnate(\'' + abId + '\')">환생</button>';
      }

      html += '</div>';
    }

    if (!hasAbility) {
      html += '<div class="empty-state">습득한 전투 어빌리티가 없습니다.\n몬스터를 사냥하면 무기 어빌리티가 성장합니다.</div>';
    }

    // 생활 어빌리티
    html += '<div class="section-title mt-8">생활 어빌리티</div>';
    var hasLifeAb = false;
    for (var labId in p.abilities) {
      var labInfo = GameState.getAbilityInfo(labId);
      if (!labInfo || labInfo.category !== 'life') continue;
      hasLifeAb = true;
      var lab = p.abilities[labId];

      html += '<div class="ability-item">';
      html += '  <div class="ability-icon" style="background:rgba(64,208,112,0.1);color:var(--accent-green)">' + (labInfo.icon || 'L') + '</div>';
      html += '  <div class="ability-info">';
      html += '    <div class="ability-name">' + labInfo.name + '</div>';
      html += '    <div class="ability-level">Lv.' + (lab.level || 0).toFixed(2) + '</div>';
      html += '    <div class="ability-bar-track"><div class="ability-bar-fill" style="width:' + (lab.level || 0) + '%;background:linear-gradient(90deg,var(--accent-green),#60e090)"></div></div>';
      html += '  </div>';
      html += '</div>';
    }

    if (!hasLifeAb) {
      html += '<div class="empty-state">습득한 생활 어빌리티가 없습니다.</div>';
    }

    // 직업 포인트
    html += '<div class="section-title mt-8">직업 포인트</div>';
    html += '<div class="card">';
    html += '  <div class="stat-row"><span class="stat-label">보유 포인트</span><span class="stat-value text-gold">' + (p.jobPoints || 0) + ' / 100</span></div>';
    html += '  <div class="stat-row"><span class="stat-label">총 어빌리티 성장량</span><span class="stat-value">' + (p.totalAbilityGain || 0).toFixed(2) + '</span></div>';
    html += '</div>';

    container.innerHTML = html;
  },

  // --- 환생 ---
  reincarnate: function(abilityId) {
    var abInfo = GameState.getAbilityInfo(abilityId);
    var name = abInfo ? abInfo.name : abilityId;
    if (confirm(name + ' 어빌리티를 환생하시겠습니까?\n\n레벨이 0으로 초기화되고, 그레이드가 1 올라갑니다.\n해당 무기 물리 데미지 +20')) {
      GameSocket.reincarnate(abilityId, function(result) {
        GameUI.showToast(result.message, result.success ? 'success' : 'error');
        if (result.player) {
          GameState.updatePlayer(result.player);
          GameUI.updateTopBar();
          GameUI.renderTab('abilities');
        }
      });
    }
  },

  // ============================================================
  // 정보 슬라이드업 메뉴
  // ============================================================
  openStatusMenu: function() {
    document.getElementById('slideup-overlay').classList.add('open');
    document.getElementById('slideup-panel').classList.add('open');
  },

  closeStatusMenu: function() {
    document.getElementById('slideup-overlay').classList.remove('open');
    document.getElementById('slideup-panel').classList.remove('open');
  },

  openStatusSub: function(subId) {
    this.closeStatusMenu();
    var content = document.getElementById('content-area');
    GameState.currentTab = 'status';
    GameState.currentSubScreen = subId;

    var navBtns = document.querySelectorAll('.nav-btn');
    for (var i = 0; i < navBtns.length; i++) {
      navBtns[i].classList.toggle('active', navBtns[i].getAttribute('data-tab') === 'status');
    }

    switch (subId) {
      case 'myinfo': this.renderMyInfo(content); break;
      case 'jobs': this.renderJobs(content); break;
      case 'abilities': this.renderAbilitiesStatus(content); break;
      case 'spells': this.renderSpells(content); break;
    }
  },

  // ============================================================
  // 내정보 화면
  // ============================================================
  renderMyInfo: function(container) {
    var p = GameState.player;
    if (!p) return;

    var jobInfo = GameState.getJobInfo(p.job);

    var html = '';
    html += '<div class="flex justify-between items-center mb-8">';
    html += '  <div class="section-title" style="margin:0">내정보</div>';
    html += '  <button class="btn btn-sm" onclick="GameUI.openStatusMenu()" style="font-size:11px">목록</button>';
    html += '</div>';

    html += '<div class="card">';
    html += '  <div class="stat-row"><span class="stat-label">이름</span><span class="stat-value">' + p.username + '</span></div>';
    html += '  <div class="stat-row"><span class="stat-label">직업</span><span class="stat-value">' + (jobInfo ? jobInfo.name : '초보자') + '</span></div>';
    html += '  <div class="stat-row"><span class="stat-label">종합 레벨</span><span class="stat-value">' + p.level + '</span></div>';
    html += '  <div class="stat-row"><span class="stat-label">골드</span><span class="stat-value text-gold">' + p.gold.toLocaleString() + ' G</span></div>';
    html += '</div>';

    html += '<div class="section-title">능력치</div>';
    html += '<div class="card">';
    html += '  <div class="stat-row"><span class="stat-label">HP</span><span class="stat-value">' + p.hp + ' / ' + p.maxHp + '</span></div>';
    html += '  <div class="stat-row"><span class="stat-label">MP</span><span class="stat-value">' + p.mp + ' / ' + p.maxMp + '</span></div>';
    html += '  <div class="stat-row"><span class="stat-label">STR (힘)</span><span class="stat-value">' + p.str + '</span></div>';
    html += '  <div class="stat-row"><span class="stat-label">AGI (민첩)</span><span class="stat-value">' + p.agi + '</span></div>';
    html += '  <div class="stat-row"><span class="stat-label">VIT (체력)</span><span class="stat-value">' + p.vit + '</span></div>';
    html += '  <div class="stat-row"><span class="stat-label">INT (지능)</span><span class="stat-value">' + p.int + '</span></div>';
    html += '  <div class="stat-row"><span class="stat-label">AC (방어력)</span><span class="stat-value">' + p.ac + '</span></div>';
    html += '  <div class="stat-row"><span class="stat-label">MR (마법방어)</span><span class="stat-value">' + p.mr + '</span></div>';
    html += '</div>';

    html += '<div class="section-title">회복</div>';
    html += '<div class="card">';
    html += '  <div class="stat-row"><span class="stat-label">HP 회복 속도</span><span class="stat-value">' + p.hpRegenSpeed + '초</span></div>';
    html += '  <div class="stat-row"><span class="stat-label">HP 회복량</span><span class="stat-value">' + p.hpRegenAmount + '</span></div>';
    html += '  <div class="stat-row"><span class="stat-label">MP 회복 속도</span><span class="stat-value">' + p.mpRegenSpeed + '초</span></div>';
    html += '  <div class="stat-row"><span class="stat-label">MP 회복량</span><span class="stat-value">' + p.mpRegenAmount + '</span></div>';
    html += '</div>';

    html += '<div class="section-title">통계</div>';
    html += '<div class="card">';
    html += '  <div class="stat-row"><span class="stat-label">처치한 몬스터</span><span class="stat-value">' + (p.stats.monstersKilled || 0) + '</span></div>';
    html += '  <div class="stat-row"><span class="stat-label">총 획득 골드</span><span class="stat-value text-gold">' + (p.stats.totalGoldEarned || 0).toLocaleString() + ' G</span></div>';
    html += '</div>';

    html += '<div style="margin-top:16px">';
    html += '  <button class="btn btn-danger w-full" onclick="GameUI.logout()">로그아웃</button>';
    html += '</div>';

    container.innerHTML = html;
  },

  // ============================================================
  // 직업 화면
  // ============================================================

  _shieldSvg: function(fillColor) {
    return '<svg viewBox="0 0 40 44" xmlns="http://www.w3.org/2000/svg">'
      + '<path d="M20 2 L36 10 L36 28 L20 42 L4 28 L4 10 Z" fill="' + fillColor + '" stroke="rgba(255,255,255,0.15)" stroke-width="1.5"/>'
      + '</svg>';
  },

  _crownSvg: function() {
    return '<svg viewBox="0 0 40 36" xmlns="http://www.w3.org/2000/svg">'
      + '<path d="M4 28 L4 14 L12 20 L20 6 L28 20 L36 14 L36 28 Z" fill="#ffd700" stroke="#b8860b" stroke-width="1"/>'
      + '<rect x="4" y="28" width="32" height="4" rx="1" fill="#ffd700" stroke="#b8860b" stroke-width="0.5"/>'
      + '<circle cx="12" cy="13" r="2" fill="#ff4757"/>'
      + '<circle cx="20" cy="5" r="2.5" fill="#ff4757"/>'
      + '<circle cx="28" cy="13" r="2" fill="#ff4757"/>'
      + '</svg>';
  },

  _jobGradeInfo: function(points) {
    if (points >= 100) return { label: 'PERFECTION!', cls: 'job-grade-perfection' };
    if (points >= 60)  return { label: 'EXPERT', cls: 'job-grade-expert' };
    if (points >= 30)  return { label: 'SOLVE', cls: 'job-grade-solve' };
    return { label: 'PURSUE', cls: 'job-grade-pursue' };
  },

  _calcJobPoints: function(job, playerAbilities) {
    var related = job.abilities || [];
    if (related.length === 0) return 0;
    var totalLevel = 0;
    for (var i = 0; i < related.length; i++) {
      var ab = playerAbilities && playerAbilities[related[i]];
      if (ab) {
        var abLevel = ab.level || 0;
        var abGrade = ab.grade || 0;
        totalLevel += abLevel + (abGrade * 100);
      }
    }
    return Math.min(100, Math.floor(totalLevel / 2));
  },

  renderJobs: function(container) {
    var p = GameState.player;
    if (!p) return;

    var jobs = GameState.gameData ? GameState.gameData.jobs : {};
    var jobInfo = GameState.getJobInfo(p.job);

    var html = '';
    html += '<div class="flex justify-between items-center mb-8">';
    html += '  <div class="section-title" style="margin:0">직업</div>';
    html += '  <button class="btn btn-sm" onclick="GameUI.openStatusMenu()" style="font-size:11px">목록</button>';
    html += '</div>';

    html += '<div class="card" style="padding:4px 0">';
    html += '  <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border-bottom:1px solid var(--border-color)">';
    html += '    <span style="font-size:12px;color:var(--text-dim)">현재 직업</span>';
    html += '    <span style="font-size:14px;font-weight:800;color:var(--accent-gold)">' + (jobInfo ? jobInfo.name : '초보자') + '</span>';
    html += '  </div>';
    html += '</div>';

    var tierGroups = {};
    for (var jId in jobs) {
      var j = jobs[jId];
      if (j.id === 'beginner') continue;
      var t = j.tier || 0;
      if (!tierGroups[t]) tierGroups[t] = [];
      tierGroups[t].push(j);
    }

    var tierLabels = { 1: '1차 직업', 2: '2차 직업', 3: '3차 직업', 4: '4차 직업' };

    for (var tier = 1; tier <= 4; tier++) {
      var group = tierGroups[tier];
      if (!group || group.length === 0) continue;

      html += '<div class="job-detail-card">';
      html += '<div class="job-tier-label">' + tierLabels[tier] + '</div>';

      for (var gi = 0; gi < group.length; gi++) {
        var job = group[gi];
        var isCurrent = (p.job === job.id);
        var jobPts = this._calcJobPoints(job, p.abilities);
        var gradeInfo = this._jobGradeInfo(jobPts);
        var pct = jobPts;

        var iconSvg = isCurrent ? this._crownSvg() : this._shieldSvg('#555');

        html += '<div class="job-row" onclick="GameUI.showJobDetail(\'' + job.id + '\')">';
        html += '  <div class="job-shield">' + iconSvg + '</div>';
        html += '  <div class="job-row-body">';
        html += '    <div class="job-row-name">' + job.name + '</div>';
        html += '    <div class="job-row-bar-wrap">';
        html += '      <div class="job-row-bar">';
        html += '        <div class="job-row-bar-fill' + (pct >= 100 ? ' perfection' : '') + '" style="width:' + pct + '%"></div>';
        html += '      </div>';
        html += '      <div class="job-row-grade ' + gradeInfo.cls + '">' + gradeInfo.label + '</div>';
        html += '    </div>';
        html += '  </div>';
        html += '</div>';
      }

      html += '</div>';
    }

    html += '<div style="padding:8px;font-size:10px;color:var(--text-dim);line-height:1.6">';
    html += '관련 어빌리티 2레벨 상승 = 잡포 1pt (최대 100pt)<br>';
    html += '1차 직업은 자유 전직 / 2차, 3차 직업은 전직 조건 필요';
    html += '</div>';

    container.innerHTML = html;
  },

  showJobDetail: function(jobId) {
    var p = GameState.player;
    if (!p) return;
    var jobs = GameState.gameData ? GameState.gameData.jobs : {};
    var job = jobs[jobId];
    if (!job) return;

    var isCurrent = (p.job === jobId);
    var jobPts = this._calcJobPoints(job, p.abilities);
    var gradeInfo = this._jobGradeInfo(jobPts);

    var content = document.getElementById('content-area');
    var html = '';
    html += '<div class="flex justify-between items-center mb-8">';
    html += '  <div class="section-title" style="margin:0">' + job.name + '</div>';
    html += '  <button class="btn btn-sm" onclick="GameUI.openStatusSub(\'jobs\')" style="font-size:11px">뒤로</button>';
    html += '</div>';

    html += '<div class="job-detail-card">';
    html += '<div class="job-detail-header">';
    html += '  <div class="job-shield">' + (isCurrent ? this._crownSvg() : this._shieldSvg('#555')) + '</div>';
    html += '  <div style="flex:1">';
    html += '    <div style="font-size:16px;font-weight:800;color:#fff">' + job.name;
    if (isCurrent) html += ' <span style="font-size:10px;color:var(--accent-gold)">(현재)</span>';
    html += '</div>';
    html += '    <div style="font-size:11px;color:var(--text-dim)">' + job.description + '</div>';
    html += '  </div>';
    html += '</div>';

    html += '<div class="job-detail-body">';

    html += '<div style="margin-bottom:10px">';
    html += '  <div style="font-size:11px;color:var(--text-dim);margin-bottom:4px">잡포인트</div>';
    html += '  <div class="job-row-bar-wrap">';
    html += '    <div class="job-row-bar" style="height:16px">';
    html += '      <div class="job-row-bar-fill' + (jobPts >= 100 ? ' perfection' : '') + '" style="width:' + jobPts + '%"></div>';
    html += '    </div>';
    html += '    <span style="font-size:13px;font-weight:800;color:#fff">' + jobPts + '/100</span>';
    html += '  </div>';
    html += '  <div style="text-align:right;margin-top:2px"><span class="job-row-grade ' + gradeInfo.cls + '" style="font-size:12px">' + gradeInfo.label + '</span></div>';
    html += '</div>';

    if (job.statGrowth && job.statGrowth.length > 0) {
      html += '<div style="margin-bottom:10px">';
      html += '  <div style="font-size:11px;color:var(--text-dim);margin-bottom:4px">잡포인트에 따른 능력치 변화</div>';
      var statNames = { str: 'STR', agi: 'AGI', vit: 'VIT', int: 'INT' };
      for (var si = 0; si < job.statGrowth.length; si++) {
        var sg = job.statGrowth[si];
        var isUp = sg.direction === 'up';
        var maxChange = sg.max || 0;
        var currentChange = Math.min(Math.floor(jobPts / sg.interval), maxChange);
        html += '<span class="job-stat-change ' + (isUp ? 'job-stat-up' : 'job-stat-down') + '">';
        html += (statNames[sg.stat] || sg.stat) + ' ' + (isUp ? '+' : '-') + currentChange + '/' + maxChange;
        html += '</span>';
      }
      html += '</div>';
    }

    var relatedAbilities = job.abilities || [];
    if (relatedAbilities.length > 0) {
      html += '<div style="margin-bottom:8px">';
      html += '  <div style="font-size:11px;color:var(--text-dim);margin-bottom:4px">관련 어빌리티</div>';
      for (var ai = 0; ai < relatedAbilities.length; ai++) {
        var abData = GameState.getAbilityInfo(relatedAbilities[ai]);
        var pAb = p.abilities && p.abilities[relatedAbilities[ai]];
        var abLv = pAb ? (pAb.level || 0) : 0;
        var abGr = pAb ? (pAb.grade || 0) : 0;
        var abName = abData ? abData.name : relatedAbilities[ai];
        html += '<div style="display:flex;align-items:center;justify-content:space-between;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04)">';
        html += '  <span style="font-size:12px;color:#fff">' + abName + '</span>';
        html += '  <span style="font-size:11px;font-weight:700;color:var(--text-dim)">' + abGr + 'G Lv.' + abLv.toFixed(2) + '</span>';
        html += '</div>';
      }
      html += '</div>';
    }

    if (job.jobChangeConditions) {
      html += '<div style="margin-bottom:8px">';
      html += '  <div style="font-size:11px;color:var(--text-dim);margin-bottom:4px">전직 조건</div>';
      for (var ci = 0; ci < job.jobChangeConditions.length; ci++) {
        var cond = job.jobChangeConditions[ci];
        if (cond.type === 'abilityAny') {
          var names = [];
          for (var cai = 0; cai < cond.abilities.length; cai++) {
            var cabData = GameState.getAbilityInfo(cond.abilities[cai]);
            names.push(cabData ? cabData.name : cond.abilities[cai]);
          }
          html += '<div style="font-size:11px;color:#aaa;padding:2px 0">';
          html += names.join(', ') + ' 중 하나 Lv.' + cond.level + ' 이상';
          html += '</div>';
        } else if (cond.type === 'abilitySum') {
          var snames = [];
          for (var sai = 0; sai < cond.abilities.length; sai++) {
            var sabData = GameState.getAbilityInfo(cond.abilities[sai]);
            snames.push(sabData ? sabData.name : cond.abilities[sai]);
          }
          html += '<div style="font-size:11px;color:#aaa;padding:2px 0">';
          html += snames.join('+') + ' 합계 ' + cond.minTotal + ' 이상';
          html += '</div>';
        } else if (cond.type === 'abilityMin') {
          var mabData = GameState.getAbilityInfo(cond.ability);
          html += '<div style="font-size:11px;color:#aaa;padding:2px 0">';
          html += (mabData ? mabData.name : cond.ability) + ' Lv.' + cond.level + ' 이상';
          html += '</div>';
        }
      }
      html += '</div>';
    }

    html += '</div></div>';

    content.innerHTML = html;
  },

  // ============================================================
  // 어빌리티 화면
  // ============================================================
  renderAbilitiesStatus: function(container) {
    var p = GameState.player;
    if (!p) return;

    var html = '';
    html += '<div class="flex justify-between items-center mb-8">';
    html += '  <div class="section-title" style="margin:0">어빌리티</div>';
    html += '  <button class="btn btn-sm" onclick="GameUI.openStatusMenu()" style="font-size:11px">목록</button>';
    html += '</div>';

    html += this.renderAbilityOverview(p);

    container.innerHTML = html;
  },

  // ============================================================
  // 스펠 화면
  // ============================================================
  renderSpells: function(container) {
    var p = GameState.player;
    if (!p) return;

    var spells = GameState.gameData ? GameState.gameData.spells : {};

    var html = '';
    html += '<div class="flex justify-between items-center mb-8">';
    html += '  <div class="section-title" style="margin:0">스펠</div>';
    html += '  <button class="btn btn-sm" onclick="GameUI.openStatusMenu()" style="font-size:11px">목록</button>';
    html += '</div>';

    var godGroups = [
      { key: 'el',     label: '엘 (El)',         color: '#ffd700', bg: 'rgba(255,215,0,0.10)' },
      { key: 'tes',    label: '테스 (Tes)',       color: '#a25ddc', bg: 'rgba(162,93,220,0.10)' },
      { key: 'brigid', label: '브리깃드 (Brigid)', color: '#ff6b3d', bg: 'rgba(255,107,61,0.10)' },
      { key: 'danu',   label: '다뉴 (Danu)',      color: '#4a9fff', bg: 'rgba(74,159,255,0.10)' },
      { key: 'maha',   label: '마하 (Maha)',      color: '#2ed573', bg: 'rgba(46,213,115,0.10)' },
      { key: 'braki',  label: '브라키 (Braki)',    color: '#c4956a', bg: 'rgba(196,149,106,0.10)' },
    ];

    var grouped = {};
    for (var sId in spells) {
      var sp = spells[sId];
      var gKey = sp.god || 'etc';
      if (!grouped[gKey]) grouped[gKey] = [];
      grouped[gKey].push(sp);
    }

    var typeLabels = { attack: '공격', heal: '회복', buff: '버프', debuff: '디버프', utility: '유틸' };

    for (var gi = 0; gi < godGroups.length; gi++) {
      var god = godGroups[gi];
      var list = grouped[god.key];
      if (!list || list.length === 0) continue;

      html += '<div class="ability-cat-label" style="color:' + god.color + '">' + god.label + '</div>';

      for (var si = 0; si < list.length; si++) {
        var spell = list[si];
        var playerSpell = (p.spells && p.spells[spell.id]) ? p.spells[spell.id] : null;
        var spLevel = playerSpell ? (playerSpell.level || 0) : 0;

        var typeTag = typeLabels[spell.type] || spell.type;

        var targetLabel = '';
        if (spell.target === 'self') targetLabel = '자신';
        else if (spell.target === 'select_user') targetLabel = '선택(유저)';
        else if (spell.target === 'select_aoe8') targetLabel = '주변 8칸';
        else if (spell.target === 'ground') targetLabel = '발밑';
        else targetLabel = '선택';

        var mpLabel = spell.mpCost === -1 ? 'MP 특수' : (spell.mpCost === 0 ? 'MP 0' : 'MP ' + spell.mpCost);

        html += '<div class="ab-card">';
        html += '  <div class="ab-icon-box" style="background:' + god.bg + '">';
        html += '    <span class="ab-icon-letter" style="color:' + god.color + '">' + (spell.icon ? spell.icon.replace('[','').replace(']','') : 'S') + '</span>';
        html += '  </div>';
        html += '  <div class="ab-card-body">';
        html += '    <div class="ab-card-top">';
        html += '      <span class="ab-grade-badge" style="background:' + god.bg + ';color:' + god.color + '">' + typeTag + '</span>';
        html += '      <span class="ab-card-name">' + spell.name + '</span>';
        html += '      <span style="margin-left:auto;font-size:10px;font-weight:700;color:var(--text-dim)">Lv.' + spLevel + '</span>';
        html += '    </div>';
        html += '    <div class="ab-card-bottom">';
        html += '      <span class="ab-level-label" style="letter-spacing:0">' + spell.description + '</span>';
        html += '    </div>';
        html += '    <div style="display:flex;gap:8px;font-size:10px;color:var(--text-dim);margin-top:2px;flex-wrap:wrap">';
        html += '      <span>' + mpLabel + '</span>';
        html += '      <span>범위: ' + targetLabel + '</span>';
        html += '    </div>';
        html += '  </div>';
        html += '</div>';
      }
    }

    if (html.indexOf('ab-card') === -1) {
      html += '<div class="empty-state">스펠 데이터를 불러오는 중...</div>';
    }

    container.innerHTML = html;
  },

  renderAbilityOverview: function(p) {
    var abilities = GameState.gameData ? GameState.gameData.abilities : {};
    var categories = [
      { key: 'weapon', label: '전투 어빌리티', icon: 'W' },
      { key: 'magic', label: '마법 어빌리티', icon: 'M' },
      { key: 'spell', label: '주문 어빌리티', icon: 'S' },
      { key: 'exploration', label: '탐험 어빌리티', icon: 'E' },
      { key: 'gathering', label: '채집 어빌리티', icon: 'G' },
      { key: 'social', label: '사회 어빌리티', icon: 'T' },
      { key: 'crafting', label: '제작 어빌리티', icon: 'C' },
    ];

    var grouped = {};
    for (var aId in abilities) {
      var ab = abilities[aId];
      var cat = ab.category || 'other';
      if (!grouped[cat]) grouped[cat] = [];
      grouped[cat].push(ab);
    }

    var html = '';
    for (var ci = 0; ci < categories.length; ci++) {
      var cat = categories[ci];
      var abList = grouped[cat.key];
      if (!abList || abList.length === 0) continue;

      html += '<div class="ability-cat-label">' + cat.label + '</div>';
      for (var ai = 0; ai < abList.length; ai++) {
        var abInfo = abList[ai];
        var playerAb = (p.abilities && p.abilities[abInfo.id]) ? p.abilities[abInfo.id] : null;
        var level = playerAb ? playerAb.level : 0;
        var grade = playerAb ? (playerAb.grade || 0) : 0;
        var levelStr = level.toFixed(2);
        var pct = level;

        var gradeLabel = '';
        if (grade >= 8) gradeLabel = 'EXCEL';
        else if (grade >= 5) gradeLabel = 'SOLVE';
        else if (grade >= 1) gradeLabel = grade + 'G';

        var barColor = 'var(--accent-red)';
        if (grade >= 8) barColor = 'var(--accent-gold)';
        else if (grade >= 5) barColor = 'var(--accent-blue)';
        else if (grade >= 1) barColor = 'var(--accent-green)';

        html += '<div class="ab-card">';
        html += '  <div class="ab-icon-box" style="background:rgba(255,255,255,0.06)">';
        html += '    <span class="ab-icon-letter">' + cat.icon + '</span>';
        html += '  </div>';
        html += '  <div class="ab-card-body">';
        html += '    <div class="ab-card-top">';
        html += '      <span class="ab-grade-badge">' + (grade > 0 ? grade + 'G' : '0G') + '</span>';
        html += '      <span class="ab-card-name">' + abInfo.name + '</span>';
        html += '    </div>';
        html += '    <div class="ab-card-bottom">';
        html += '      <span class="ab-level-label">LEVEL</span>';
        html += '      <span class="ab-level-value">' + levelStr + '</span>';
        html += '    </div>';
        html += '    <div class="ab-bar-track">';
        html += '      <div class="ab-bar-fill" style="width:' + pct + '%;background:' + barColor + '"></div>';
        html += '    </div>';
        if (gradeLabel) {
          html += '    <div class="ab-grade-tag" style="color:' + barColor + '">' + gradeLabel + '</div>';
        }
        html += '  </div>';
        html += '</div>';
      }
    }

    if (html === '') {
      html = '<div class="empty-state">아직 습득한 어빌리티가 없습니다.</div>';
    }

    return html;
  },

  // ============================================================
  // 강화 화면
  // ============================================================
  renderEnhance: function(container) {
    var p = GameState.player;
    if (!p) return;

    var html = '';
    html += '<div class="section-title">장비 강화</div>';

    var hasEquipment = false;
    var slots = [
      { key: 'weapon', label: '무기' },
      { key: 'helmet', label: '투구' },
      { key: 'body', label: '갑옷' },
      { key: 'gloves', label: '장갑' },
      { key: 'boots', label: '신발' },
      { key: 'shield', label: '방패' },
      { key: 'ring', label: '반지' },
      { key: 'necklace', label: '목걸이' },
    ];

    for (var i = 0; i < slots.length; i++) {
      var s = slots[i];
      var equipped = p.equipment[s.key];
      if (!equipped) continue;
      var itemInfo = GameState.getItemInfo(equipped);
      if (!itemInfo) continue;
      hasEquipment = true;

      var enhanceLevel = 0;
      for (var j = 0; j < p.inventory.length; j++) {
        if (p.inventory[j].itemId === equipped && p.inventory[j].enhance) {
          enhanceLevel = p.inventory[j].enhance;
          break;
        }
      }

      html += '<div class="area-card">';
      html += '  <div class="area-icon" style="background:rgba(240,192,64,0.1);color:var(--accent-gold)">' + (itemInfo.icon || '+') + '</div>';
      html += '  <div class="area-info">';
      html += '    <div class="area-name">' + s.label + ': ' + itemInfo.name + (enhanceLevel > 0 ? ' +' + enhanceLevel : '') + '</div>';
      html += '    <div class="area-desc">' + this.getItemStatText(itemInfo) + '</div>';
      html += '  </div>';
      html += '</div>';
    }

    if (!hasEquipment) {
      html += '<div class="empty-state">장착된 장비가 없습니다.<br>장비를 먼저 장착해주세요.</div>';
    }

    html += '<div class="section-title" style="margin-top:16px">필요 재료</div>';
    html += '<div class="card">';
    html += '  <div class="stat-row"><span class="stat-label">인챈트 스톤</span><span class="stat-value">기본 강화에 사용</span></div>';
    html += '  <div class="stat-row"><span class="stat-label">고급 인챈트 스톤</span><span class="stat-value">고급 강화에 사용</span></div>';
    html += '</div>';

    html += '<div class="coming-soon" style="padding:20px">';
    html += '  <div class="coming-soon-desc">강화 시스템 업데이트 예정</div>';
    html += '</div>';

    container.innerHTML = html;
  },

  // ============================================================
  // 생산 화면
  // ============================================================
  renderCraft: function(container) {
    var html = '';
    html += '<div class="section-title">생산</div>';

    html += '<div class="card">';
    html += '  <div class="card-title"><span class="icon">C</span>제작 카테고리</div>';
    html += '  <div class="stat-row"><span class="stat-label">물약 조합</span><span class="stat-value text-dim">약초 + 빈 병</span></div>';
    html += '  <div class="stat-row"><span class="stat-label">무기 제작</span><span class="stat-value text-dim">철광석 + 나뭇가지</span></div>';
    html += '  <div class="stat-row"><span class="stat-label">방어구 제작</span><span class="stat-value text-dim">가죽 + 철광석</span></div>';
    html += '  <div class="stat-row"><span class="stat-label">마법 부여</span><span class="stat-value text-dim">마력 결정 + 장비</span></div>';
    html += '</div>';

    html += '<div class="coming-soon">';
    html += '  <div class="coming-soon-icon">C</div>';
    html += '  <div class="coming-soon-text">생산 시스템 준비 중</div>';
    html += '  <div class="coming-soon-desc">채집 재료를 모아 아이템을 제작할 수 있습니다</div>';
    html += '</div>';

    container.innerHTML = html;
  },

  // ============================================================
  // 길드 화면
  // ============================================================
  renderGuild: function(container) {
    var html = '';
    html += '<div class="section-title">길드</div>';

    html += '<div class="card">';
    html += '  <div class="card-title"><span class="icon">G</span>길드 시스템</div>';
    html += '  <div class="stat-row"><span class="stat-label">길드 창설</span><span class="stat-value text-dim">Lv.20 이상</span></div>';
    html += '  <div class="stat-row"><span class="stat-label">길드 가입</span><span class="stat-value text-dim">Lv.10 이상</span></div>';
    html += '  <div class="stat-row"><span class="stat-label">길드전</span><span class="stat-value text-dim">길드원 5명 이상</span></div>';
    html += '</div>';

    html += '<div class="coming-soon">';
    html += '  <div class="coming-soon-icon">G</div>';
    html += '  <div class="coming-soon-text">길드 시스템 준비 중</div>';
    html += '  <div class="coming-soon-desc">다른 모험가들과 함께 길드를 결성하세요</div>';
    html += '</div>';

    container.innerHTML = html;
  },

  // --- 로그아웃 ---
  logout: function() {
    if (confirm('로그아웃 하시겠습니까?')) {
      GameState.player = null;
      GameState.isLoggedIn = false;
      GameState.currentTab = 'town';
      GameState.clearCombatLogs();
      document.getElementById('combat-log-area').classList.add('hidden');
      this.showScreen('screen-login');
      document.getElementById('login-username').value = '';
      document.getElementById('login-password').value = '';
    }
  },
};
