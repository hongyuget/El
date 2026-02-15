// ============================================================
// routes.ts - Express 라우트 + Socket.io 게임 서버
// ============================================================

import type { Express } from "express";
import { createServer, type Server } from "node:http";
import { Server as SocketIOServer } from "socket.io";
import * as path from "path";

// 게임 로직 모듈 (CommonJS)
const auth = require("../src/logic/auth");
const playerLogic = require("../src/logic/player");
const combat = require("../src/logic/combat");
const action = require("../src/logic/action");
const gameData = require("../src/data");

export async function registerRoutes(app: Express): Promise<Server> {
  const httpServer = createServer(app);

  // --- Socket.IO 서버 생성 ---
  const io = new SocketIOServer(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });

  // --- 접속 중인 플레이어 추적 ---
  const onlinePlayers: Record<string, { socketId: string; username: string }> = {};
  // 전투 타이머 추적
  const combatTimers: Record<string, NodeJS.Timeout> = {};
  // HP/MP 회복 타이머
  const regenTimers: Record<string, NodeJS.Timeout> = {};

  // --- API: 게임 데이터 제공 (클라이언트에서 사용) ---
  app.get("/api/gamedata", (_req, res) => {
    res.json({
      items: gameData.ALL_ITEMS,
      abilities: gameData.ALL_ABILITIES,
      spells: gameData.SPELLS,
      jobs: gameData.JOBS,
      maps: gameData.MAPS,
      monsters: gameData.MONSTERS,
      balance: {
        abilityCountTable: gameData.ABILITY_COUNT_TABLE,
        gradeSystem: gameData.GRADE_SYSTEM,
        initialStats: gameData.INITIAL_STATS,
        jobPointSystem: gameData.JOB_POINT_SYSTEM,
        combatBalance: gameData.COMBAT_BALANCE,
      },
    });
  });

  // --- Socket.IO 이벤트 핸들링 ---
  io.on("connection", (socket) => {
    console.log(`[소켓] 연결됨: ${socket.id}`);
    let currentUser: string | null = null;

    // === 회원가입 ===
    socket.on("register", (data: { username: string; password: string }, cb) => {
      const result = auth.register(data.username, data.password);
      cb(result);
    });

    // === 로그인 ===
    socket.on("login", (data: { username: string; password: string }, cb) => {
      const result = auth.login(data.username, data.password);
      if (result.success) {
        currentUser = data.username;
        const player = playerLogic.loadPlayer(data.username);
        playerLogic.recalculateStats(player);

        if (player.currentArea && !gameData.MAPS[player.currentArea]) {
          player.currentArea = null;
          player.position = null;
          player.inCombat = false;
          player.combatTarget = null;
        }

        playerLogic.savePlayer(player);

        onlinePlayers[data.username] = { socketId: socket.id, username: data.username };

        startRegenTimer(data.username);

        cb({ success: true, player: player });
      } else {
        cb(result);
      }
    });

    // === 플레이어 데이터 요청 ===
    socket.on("getPlayer", (cb) => {
      if (!currentUser) return cb({ success: false, message: "로그인이 필요합니다." });
      const player = playerLogic.loadPlayer(currentUser);
      cb({ success: true, player: player });
    });

    // === 지역 진입 ===
    socket.on("enterArea", (data: { areaId: string }, cb) => {
      if (!currentUser) return cb({ success: false, message: "로그인이 필요합니다." });
      const player = playerLogic.loadPlayer(currentUser);
      const result = action.enterArea(player, data.areaId);
      playerLogic.savePlayer(player);
      cb({ ...result, player: player });
    });

    // === 지역 떠나기 ===
    socket.on("leaveArea", (cb) => {
      if (!currentUser) return cb({ success: false, message: "로그인이 필요합니다." });
      const player = playerLogic.loadPlayer(currentUser);
      stopCombatTimer(currentUser);
      const result = action.leaveArea(player);
      playerLogic.savePlayer(player);
      cb({ ...result, player: player });
    });

    // === 그리드 이동 ===
    socket.on("move", (data: { direction: string }, cb) => {
      if (!currentUser) return cb({ success: false, message: "로그인이 필요합니다." });
      const player = playerLogic.loadPlayer(currentUser);
      if (player.inCombat) return cb({ success: false, message: "전투 중에는 이동할 수 없습니다." });
      const result = action.moveOnGrid(player, data.direction);
      playerLogic.savePlayer(player);
      cb({ ...result, player: player });
    });

    // === 전투 시작 ===
    socket.on("startCombat", (data: { monsterId: string }, cb) => {
      if (!currentUser) return cb({ success: false, message: "로그인이 필요합니다." });
      const player = playerLogic.loadPlayer(currentUser);
      if (player.inCombat) return cb({ success: false, message: "이미 전투 중입니다." });

      const monsterData = gameData.MONSTERS[data.monsterId];
      if (!monsterData) return cb({ success: false, message: "몬스터를 찾을 수 없습니다." });

      // 몬스터 인스턴스 생성
      const monster = { ...monsterData, currentHp: monsterData.hp };
      player.inCombat = true;
      player.combatTarget = monster;
      playerLogic.savePlayer(player);

      cb({ success: true, player: player, monster: monster });

      // 자동 전투 타이머 시작
      const attackSpeed = gameData.STAT_FORMULAS.attackSpeed(player.agi);
      startCombatTimer(currentUser, attackSpeed);
    });

    // === 전투 중단 (도망) ===
    socket.on("fleeCombat", (cb) => {
      if (!currentUser) return cb({ success: false, message: "로그인이 필요합니다." });
      const player = playerLogic.loadPlayer(currentUser);
      stopCombatTimer(currentUser);

      player.inCombat = false;
      player.combatTarget = null;
      playerLogic.savePlayer(player);

      cb({ success: true, message: "전투에서 도망쳤습니다.", player: player });
    });

    // === 아이템 장착 ===
    socket.on("equipItem", (data: { index: number }, cb) => {
      if (!currentUser) return cb({ success: false, message: "로그인이 필요합니다." });
      const player = playerLogic.loadPlayer(currentUser);
      const result = playerLogic.equipItem(player, data.index);
      playerLogic.savePlayer(player);
      cb({ ...result, player: player });
    });

    // === 장비 해제 ===
    socket.on("unequipItem", (data: { slot: string }, cb) => {
      if (!currentUser) return cb({ success: false, message: "로그인이 필요합니다." });
      const player = playerLogic.loadPlayer(currentUser);
      const result = playerLogic.unequipItem(player, data.slot);
      playerLogic.savePlayer(player);
      cb({ ...result, player: player });
    });

    // === 아이템 사용 ===
    socket.on("useItem", (data: { index: number }, cb) => {
      if (!currentUser) return cb({ success: false, message: "로그인이 필요합니다." });
      const player = playerLogic.loadPlayer(currentUser);
      const result = playerLogic.useItem(player, data.index);
      playerLogic.savePlayer(player);
      cb({ ...result, player: player });
    });

    // === 상점 구매 ===
    socket.on("buyItem", (data: { itemId: string; quantity: number }, cb) => {
      if (!currentUser) return cb({ success: false, message: "로그인이 필요합니다." });
      const player = playerLogic.loadPlayer(currentUser);
      const result = action.buyItem(player, data.itemId, data.quantity || 1);
      playerLogic.savePlayer(player);
      cb({ ...result, player: player });
    });

    // === 상점 판매 ===
    socket.on("sellItem", (data: { index: number; quantity: number }, cb) => {
      if (!currentUser) return cb({ success: false, message: "로그인이 필요합니다." });
      const player = playerLogic.loadPlayer(currentUser);
      const result = action.sellItem(player, data.index, data.quantity || 1);
      playerLogic.savePlayer(player);
      cb({ ...result, player: player });
    });

    // === 여관 휴식 ===
    socket.on("restAtInn", (cb) => {
      if (!currentUser) return cb({ success: false, message: "로그인이 필요합니다." });
      const player = playerLogic.loadPlayer(currentUser);
      const result = action.restAtInn(player);
      playerLogic.savePlayer(player);
      cb({ ...result, player: player });
    });

    // === 아이템 강화 ===
    socket.on("enhanceItem", (data: { index: number }, cb) => {
      if (!currentUser) return cb({ success: false, message: "로그인이 필요합니다." });
      const player = playerLogic.loadPlayer(currentUser);
      const result = action.enhanceItem(player, data.index);
      playerLogic.savePlayer(player);
      cb({ ...result, player: player });
    });

    // === 어빌리티 환생 (그레이드 업) ===
    socket.on("reincarnate", (data: { abilityId: string }, cb) => {
      if (!currentUser) return cb({ success: false, message: "로그인이 필요합니다." });
      const player = playerLogic.loadPlayer(currentUser);
      const ab = player.abilities[data.abilityId];
      if (!ab || ab.level < 100) {
        return cb({ success: false, message: "어빌리티가 100에 도달해야 환생할 수 있습니다." });
      }
      if (ab.grade >= gameData.GRADE_SYSTEM.maxGrade) {
        return cb({ success: false, message: "최대 그레이드에 도달했습니다." });
      }

      ab.grade += 1;
      ab.level = 0;
      ab.count = 0;
      playerLogic.recalculateStats(player);
      playerLogic.savePlayer(player);
      cb({
        success: true,
        message: `${data.abilityId} 환생 완료! 그레이드 ${ab.grade} (무기 데미지 +${ab.grade * gameData.GRADE_SYSTEM.bonusDamagePerGrade})`,
        player: player,
      });
    });

    // === 접속 종료 ===
    socket.on("disconnect", () => {
      console.log(`[소켓] 연결 해제: ${socket.id}`);
      if (currentUser) {
        stopCombatTimer(currentUser);
        stopRegenTimer(currentUser);
        delete onlinePlayers[currentUser];
      }
    });

    // --- 전투 타이머 함수 ---
    function startCombatTimer(username: string, attackSpeed: number) {
      stopCombatTimer(username);
      combatTimers[username] = setInterval(() => {
        const player = playerLogic.loadPlayer(username);
        if (!player.inCombat || !player.combatTarget) {
          stopCombatTimer(username);
          return;
        }

        const result = combat.executeCombatTurn(player, player.combatTarget);

        // 로그 전송
        socket.emit("combatLog", result.log);

        if (result.monsterDead) {
          // 보상 처리
          player.gold += result.goldGained;
          player.stats.monstersKilled += 1;
          player.stats.totalGoldEarned += result.goldGained;

          // 어빌리티 경험치 획득
          const weaponId = player.equipment?.weapon;
          const weaponData = weaponId ? gameData.ALL_ITEMS[weaponId] : null;
          const abilityType = weaponData?.abilityType || "basicSword";
          const abilityMessages = combat.gainAbilityCount(player, abilityType, 1);

          // 드롭 아이템 처리
          const drops = combat.calculateDrops(player.combatTarget);
          const dropMessages: string[] = [];
          for (const drop of drops) {
            playerLogic.addItemToInventory(player, drop.itemId, drop.quantity);
            const item = gameData.ALL_ITEMS[drop.itemId];
            dropMessages.push(`${item?.name || drop.itemId} x${drop.quantity} 획득!`);
          }

          // 전투 종료
          player.inCombat = false;
          player.combatTarget = null;
          stopCombatTimer(username);

          playerLogic.recalculateStats(player);
          playerLogic.savePlayer(player);

          socket.emit("combatEnd", {
            victory: true,
            goldGained: result.goldGained,
            drops: drops,
            dropMessages: dropMessages,
            abilityMessages: abilityMessages,
            player: player,
          });
        } else if (result.playerDead) {
          // 사망 처리 - 마을로
          player.inCombat = false;
          player.combatTarget = null;
          player.currentArea = null;
          player.position = null;
          player.hp = Math.floor(player.maxHp * 0.1);
          player.mp = Math.floor(player.maxMp * 0.1);
          const goldLoss = Math.floor(player.gold * 0.1);
          player.gold -= goldLoss;
          stopCombatTimer(username);

          playerLogic.savePlayer(player);

          socket.emit("combatEnd", {
            victory: false,
            goldLoss: goldLoss,
            player: player,
          });
        } else {
          // 전투 계속
          playerLogic.savePlayer(player);
          socket.emit("combatUpdate", {
            player: player,
            monster: player.combatTarget,
          });
        }
      }, attackSpeed);
    }

    function stopCombatTimer(username: string) {
      if (combatTimers[username]) {
        clearInterval(combatTimers[username]);
        delete combatTimers[username];
      }
    }

    // --- HP/MP 회복 타이머 ---
    function startRegenTimer(username: string) {
      stopRegenTimer(username);
      regenTimers[username] = setInterval(() => {
        const player = playerLogic.loadPlayer(username);
        if (!player.inCombat) {
          const changed = playerLogic.naturalRegen(player);
          if (changed) {
            playerLogic.savePlayer(player);
            socket.emit("regenTick", { hp: player.hp, maxHp: player.maxHp, mp: player.mp, maxMp: player.maxMp });
          }
        }
      }, 5000);
    }

    function stopRegenTimer(username: string) {
      if (regenTimers[username]) {
        clearInterval(regenTimers[username]);
        delete regenTimers[username];
      }
    }
  });

  return httpServer;
}
