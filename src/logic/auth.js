// ============================================================
// auth.js - 회원가입 / 로그인 인증 처리
// ============================================================
// JSON 파일 기반으로 유저 데이터를 저장하고 불러옵니다.
// 비밀번호는 간단한 해시 처리를 합니다 (프로토타입용).
// ============================================================

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DB_PATH = path.join(__dirname, '..', 'database', 'users.json');

// --- 유저 데이터 파일 읽기 ---
function loadUsers() {
  try {
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch (e) {
    return {};
  }
}

// --- 유저 데이터 파일 저장 ---
function saveUsers(users) {
  fs.writeFileSync(DB_PATH, JSON.stringify(users, null, 2), 'utf-8');
}

// --- 비밀번호 해시 (SHA-256) ---
function hashPassword(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

// --- 회원가입 ---
function register(username, password) {
  if (!username || username.length < 2 || username.length > 12) {
    return { success: false, message: '닉네임은 2~12자로 입력해주세요.' };
  }
  if (!password || password.length < 4) {
    return { success: false, message: '비밀번호는 4자 이상 입력해주세요.' };
  }
  const users = loadUsers();
  if (users[username]) {
    return { success: false, message: '이미 존재하는 닉네임입니다.' };
  }
  users[username] = {
    username: username,
    password: hashPassword(password),
    createdAt: Date.now(),
  };
  saveUsers(users);
  return { success: true, message: '회원가입 성공!' };
}

// --- 로그인 ---
function login(username, password) {
  if (!username || !password) {
    return { success: false, message: '닉네임과 비밀번호를 입력해주세요.' };
  }
  const users = loadUsers();
  const user = users[username];
  if (!user) {
    return { success: false, message: '존재하지 않는 닉네임입니다.' };
  }
  if (user.password !== hashPassword(password)) {
    return { success: false, message: '비밀번호가 일치하지 않습니다.' };
  }
  return { success: true, message: '로그인 성공!', username: username };
}

// --- 유저 데이터 존재 확인 ---
function userExists(username) {
  const users = loadUsers();
  return !!users[username];
}

module.exports = { register, login, userExists, loadUsers, saveUsers };
