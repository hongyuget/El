// ============================================================
// app.js - 앱 초기화 및 이벤트 바인딩
// ============================================================
// SPA의 진입점입니다. DOM 로드 시 소켓 연결, 이벤트 리스너 등록
// ============================================================

(function() {
  'use strict';

  // --- DOM 로드 완료 시 초기화 ---
  document.addEventListener('DOMContentLoaded', function() {
    // 소켓 초기화
    GameSocket.init();

    // 게임 데이터 로드
    GameSocket.loadGameData(function(success) {
      if (success) {
        console.log('[앱] 게임 데이터 로드 완료');
      } else {
        console.error('[앱] 게임 데이터 로드 실패');
        GameUI.showToast('게임 데이터를 불러올 수 없습니다.', 'error');
      }
    });

    // 이벤트 리스너 등록
    bindLoginEvents();
    bindNavEvents();
    bindCombatLogEvents();
    bindKeyboardEvents();
  });

  // === 로그인/회원가입 이벤트 ===
  function bindLoginEvents() {
    var btnLogin = document.getElementById('btn-login');
    var btnRegister = document.getElementById('btn-register');
    var msgEl = document.getElementById('login-message');
    var usernameInput = document.getElementById('login-username');
    var passwordInput = document.getElementById('login-password');

    // 로그인 버튼
    btnLogin.addEventListener('click', function() {
      var username = usernameInput.value.trim();
      var password = passwordInput.value;
      msgEl.textContent = '';
      msgEl.className = 'form-message';

      if (!username || !password) {
        msgEl.textContent = '닉네임과 비밀번호를 입력해주세요.';
        return;
      }

      btnLogin.disabled = true;
      GameSocket.login(username, password, function(result) {
        btnLogin.disabled = false;
        if (result.success) {
          GameState.updatePlayer(result.player);
          GameState.isLoggedIn = true;
          GameUI.updateTopBar();
          GameUI.showScreen('screen-main');
          GameUI.renderTab('town');
        } else {
          msgEl.textContent = result.message;
        }
      });
    });

    // 회원가입 버튼
    btnRegister.addEventListener('click', function() {
      var username = usernameInput.value.trim();
      var password = passwordInput.value;
      msgEl.textContent = '';
      msgEl.className = 'form-message';

      if (!username || !password) {
        msgEl.textContent = '닉네임과 비밀번호를 입력해주세요.';
        return;
      }

      btnRegister.disabled = true;
      GameSocket.register(username, password, function(result) {
        btnRegister.disabled = false;
        if (result.success) {
          msgEl.textContent = result.message;
          msgEl.className = 'form-message success';
        } else {
          msgEl.textContent = result.message;
        }
      });
    });

    // 엔터 키로 로그인
    passwordInput.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        btnLogin.click();
      }
    });
    usernameInput.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        passwordInput.focus();
      }
    });
  }

  // === 하단 네비게이션 이벤트 ===
  function bindNavEvents() {
    var navBtns = document.querySelectorAll('.nav-btn');
    for (var i = 0; i < navBtns.length; i++) {
      navBtns[i].addEventListener('click', function() {
        var tab = this.getAttribute('data-tab');
        GameUI.renderTab(tab);
      });
    }
  }

  // === 전투 로그 닫기 ===
  function bindCombatLogEvents() {
    var closeBtn = document.getElementById('btn-close-log');
    if (closeBtn) {
      closeBtn.addEventListener('click', function() {
        document.getElementById('combat-log-area').classList.add('hidden');
      });
    }
  }

  // === 키보드 이동 (PC 지원) ===
  function bindKeyboardEvents() {
    document.addEventListener('keydown', function(e) {
      if (!GameState.isLoggedIn) return;
      if (!GameState.player || !GameState.player.currentArea) return;
      if (GameState.player.inCombat) return;

      var direction = null;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          direction = 'up';
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          direction = 'down';
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          direction = 'left';
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          direction = 'right';
          break;
      }

      if (direction) {
        e.preventDefault();
        GameUI.movePlayer(direction);
      }
    });
  }

})();
