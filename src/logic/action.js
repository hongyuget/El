// ============================================================
// action.js - 이동, 아이템 사용, 생활 행동, 상점 등 처리
// ============================================================

const gameData = require('../data');
const playerLogic = require('./player');

// --- 상점: 아이템 구매 ---
function buyItem(player, itemId, quantity) {
  const item = gameData.ALL_ITEMS[itemId];
  if (!item) return { success: false, message: '존재하지 않는 아이템입니다.' };

  quantity = quantity || 1;
  const totalCost = item.price * quantity;
  if (player.gold < totalCost) {
    return { success: false, message: `골드가 부족합니다. (필요: ${totalCost}G, 보유: ${player.gold}G)` };
  }

  player.gold -= totalCost;
  playerLogic.addItemToInventory(player, itemId, quantity);
  return { success: true, message: `${item.name} x${quantity}을(를) 구매했습니다. (-${totalCost}G)` };
}

// --- 상점: 아이템 판매 ---
function sellItem(player, inventoryIndex, quantity) {
  const invItem = player.inventory[inventoryIndex];
  if (!invItem) return { success: false, message: '아이템이 없습니다.' };

  const item = gameData.ALL_ITEMS[invItem.itemId];
  if (!item) return { success: false, message: '아이템 데이터 오류.' };

  quantity = Math.min(quantity || 1, invItem.quantity);
  const totalGold = (item.sellPrice || Math.floor(item.price / 2)) * quantity;

  player.gold += totalGold;
  playerLogic.removeItemFromInventory(player, invItem.itemId, quantity);

  return { success: true, message: `${item.name} x${quantity}을(를) 판매했습니다. (+${totalGold}G)` };
}

// --- 여관: HP/MP 완전 회복 ---
function restAtInn(player) {
  const cost = Math.max(10, player.level * 2);
  if (player.gold < cost) {
    return { success: false, message: `골드가 부족합니다. (필요: ${cost}G)` };
  }

  player.gold -= cost;
  player.hp = player.maxHp;
  player.mp = player.maxMp;
  return { success: true, message: `여관에서 휴식했습니다. HP/MP 완전 회복! (-${cost}G)` };
}

// --- 맵 진입 ---
function enterArea(player, areaId) {
  const area = gameData.MAPS[areaId];
  if (!area) return { success: false, message: '존재하지 않는 지역입니다.' };

  player.currentArea = areaId;
  // 그리드 중앙에 배치
  const center = Math.floor(area.gridSize / 2);
  player.position = { x: center, y: center };

  return { success: true, message: `${area.name}에 진입했습니다.`, area: area };
}

// --- 맵 떠나기 ---
function leaveArea(player) {
  player.currentArea = null;
  player.position = null;
  player.inCombat = false;
  player.combatTarget = null;
  return { success: true, message: '마을로 돌아왔습니다.' };
}

// --- 그리드 이동 ---
function moveOnGrid(player, direction) {
  if (!player.currentArea || !player.position) {
    return { success: false, message: '지역에 진입하지 않았습니다.' };
  }

  const area = gameData.MAPS[player.currentArea];
  if (!area) return { success: false, message: '맵 데이터 오류.' };

  const newPos = { ...player.position };
  switch (direction) {
    case 'up': newPos.y -= 1; break;
    case 'down': newPos.y += 1; break;
    case 'left': newPos.x -= 1; break;
    case 'right': newPos.x += 1; break;
    default: return { success: false, message: '잘못된 방향입니다.' };
  }

  if (newPos.x < 0 || newPos.x >= area.gridSize || newPos.y < 0 || newPos.y >= area.gridSize) {
    return { success: false, message: '이동할 수 없는 방향입니다.' };
  }

  player.position = newPos;
  return { success: true, message: `이동했습니다. (${newPos.x}, ${newPos.y})` };
}

// --- 아이템 강화 ---
function enhanceItem(player, inventoryIndex) {
  const invItem = player.inventory[inventoryIndex];
  if (!invItem) return { success: false, message: '아이템을 선택해주세요.' };

  const item = gameData.ALL_ITEMS[invItem.itemId];
  if (!item) return { success: false, message: '아이템 데이터 오류.' };
  if (item.type !== 'weapon' && item.type !== 'armor') {
    return { success: false, message: '무기와 방어구만 강화할 수 있습니다.' };
  }

  // 인챈트 스톤 확인
  const stoneIndex = player.inventory.findIndex(i => i.itemId === 'enchantStone');
  if (stoneIndex === -1) {
    return { success: false, message: '인챈트 스톤이 필요합니다.' };
  }

  // 현재 강화 수치
  const currentEnhance = invItem.enhance || 0;

  // 성공 확률 (강화 수치가 높을수록 감소)
  const successRate = Math.max(10, 100 - currentEnhance * 10);
  const success = Math.random() * 100 < successRate;

  // 인챈트 스톤 소모
  playerLogic.removeItemFromInventory(player, 'enchantStone', 1);

  if (success) {
    invItem.enhance = currentEnhance + 1;
    return {
      success: true,
      enhanced: true,
      message: `강화 성공! ${item.name} +${invItem.enhance} (성공률: ${successRate}%)`,
    };
  } else {
    return {
      success: true,
      enhanced: false,
      message: `강화 실패... (성공률: ${successRate}%)`,
    };
  }
}

module.exports = {
  buyItem,
  sellItem,
  restAtInn,
  enterArea,
  leaveArea,
  moveOnGrid,
  enhanceItem,
};
