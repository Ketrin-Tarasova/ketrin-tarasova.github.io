// ============================================
// ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ
// ============================================
let overdriveActive = false;
let currentMode = "normal";
let gameRunning = false;
let gameWon = false;
let score = 0;
let lives = 3;
let combo = 1;
let maxCombo = 1;
let comboTimer = 0;
let items = [];
let gameLoopId = null;
let gameSpeedMultiplier = 1;
let gameStartTime = 0;
let gameElapsedTime = 0;
const WIN_SCORE = 300;

let merchProgress = {
  keysFound: 0,
  gamesPlayed: 0,
  generatorsUsed: 0,
  modesSwitched: 0,
  gameWon: false,
};

let merchAttempts = 0;

// ============================================
// 1. ПИКСЕЛЬ-АРТ ТАЙКО
// ============================================
const canvas = document.getElementById("taykoCanvas");
const ctx = canvas ? canvas.getContext("2d") : null;
const statusEl = document.getElementById("taykoStatus");

const sprites = {
  normal: [
    "0000000000000000",
    "0000000000000000",
    "0000111111100000",
    "0001111111110000",
    "0011111111111000",
    "0011111111111000",
    "0011001100111000",
    "0011001100111000",
    "0011111111111000",
    "0011111111111000",
    "0001111111110000",
    "0000111111100000",
    "0000011111000000",
    "0000001110000000",
    "0000000000000000",
    "0000000000000000",
  ],
  dragon: [
    "0000000000000000",
    "0000000000000000",
    "0000111111100000",
    "0001111111110000",
    "0011111111111000",
    "0011111111111000",
    "0011101100111000",
    "0011111111111000",
    "0011111111111000",
    "0011111111111000",
    "0001111111110000",
    "0000111111100000",
    "0000011111000000",
    "0000001110000000",
    "0000000000000000",
    "0000000000000000",
  ],
  robot: [
    "0000000000000000",
    "0000000000000000",
    "0000111111100000",
    "0001111111110000",
    "0011111111111000",
    "0011111111111000",
    "0011111111111000",
    "0011111111111000",
    "0011111111111000",
    "0011111111111000",
    "0001111111110000",
    "0000111111100000",
    "0000011111000000",
    "0000001110000000",
    "0000000000000000",
    "0000000000000000",
  ],
  saboteur: [
    "0000000000000000",
    "0000000000000000",
    "0000111111100000",
    "0001111111110000",
    "0011111111111000",
    "0011111111111000",
    "0011011100111000",
    "0011111111111000",
    "0011111111111000",
    "0011111111111000",
    "0001111111110000",
    "0000111111100000",
    "0000011111000000",
    "0000001110000000",
    "0000000000000000",
    "0000000000000000",
  ],
};

const colors = {
  normal: "#39ff14",
  dragon: "#ff0044",
  robot: "#00ff00",
  saboteur: "#ffff00",
};

function drawTayko(mode) {
  if (!ctx) return;
  const sprite = sprites[mode] || sprites.normal;
  const color = colors[mode] || colors.normal;

  ctx.clearRect(0, 0, 16, 16);

  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      if (sprite[y][x] === "1") {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }

  if (mode === "normal" || mode === "saboteur") {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(6, 6, 1, 1);
    ctx.fillRect(9, 6, 1, 1);
  }
  if (mode === "dragon") {
    ctx.fillStyle = "#ff0000";
    ctx.fillRect(6, 6, 1, 1);
    ctx.fillRect(9, 6, 1, 1);
  }
  if (mode === "robot") {
    ctx.fillStyle = "#000000";
    ctx.fillRect(5, 5, 2, 2);
    ctx.fillRect(9, 5, 2, 2);
  }
}

function setTaykoMode(mode) {
  currentMode = mode;
  merchProgress.modesSwitched++;
  drawTayko(mode);
  if (statusEl) statusEl.textContent = "РЕЖИМ: " + mode.toUpperCase();

  document.body.classList.remove("mode-dragon", "mode-robot", "mode-saboteur");
  if (mode === "dragon") document.body.classList.add("mode-dragon");
  if (mode === "robot") document.body.classList.add("mode-robot");
  if (mode === "saboteur") document.body.classList.add("mode-saboteur");

  playSound("ding");
  triggerGlitch();

  clearTimeout(window.taykoTimeout);
  window.taykoTimeout = setTimeout(function () {
    setTaykoMode("normal");
    document.body.classList.remove(
      "mode-dragon",
      "mode-robot",
      "mode-saboteur",
    );
  }, 8000);
}

const taykoPixel = document.getElementById("taykoPixel");
if (taykoPixel) {
  taykoPixel.addEventListener("click", function () {
    const modes = ["normal", "dragon", "robot", "saboteur"];
    const currentIndex = modes.indexOf(currentMode);
    const nextIndex = (currentIndex + 1) % modes.length;
    setTaykoMode(modes[nextIndex]);
  });
}
drawTayko("normal");

// ============================================
// 2. ЗВУКИ (С ЗАЩИТОЙ ОТ СТАРЫХ БРАУЗЕРОВ)
// ============================================
let audioCtx = null;

function playSound(type) {
  try {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    if (type === "ding") {
      oscillator.frequency.value = 800;
      oscillator.type = "sine";
      gainNode.gain.value = 0.1;
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.2);
    } else if (type === "hit") {
      oscillator.frequency.value = 150;
      oscillator.type = "sawtooth";
      gainNode.gain.value = 0.2;
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.15);
    } else if (type === "gameover") {
      oscillator.frequency.value = 100;
      oscillator.type = "sawtooth";
      gainNode.gain.value = 0.25;
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.6);
    } else if (type === "combo") {
      oscillator.frequency.value = 1200;
      oscillator.type = "square";
      gainNode.gain.value = 0.1;
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.1);
    } else if (type === "troll") {
      oscillator.frequency.value = 300;
      oscillator.type = "square";
      gainNode.gain.value = 0.15;
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.1);
      setTimeout(function () {
        try {
          const osc2 = audioCtx.createOscillator();
          const gain2 = audioCtx.createGain();
          osc2.connect(gain2);
          gain2.connect(audioCtx.destination);
          osc2.frequency.value = 200;
          osc2.type = "square";
          gain2.gain.value = 0.15;
          osc2.start();
          osc2.stop(audioCtx.currentTime + 0.15);
        } catch (e) {}
      }, 120);
    }
  } catch (e) {}
}

// ============================================
// 3. ГЛИТЧ
// ============================================
function triggerGlitch() {
  const overlay = document.getElementById("glitchOverlay");
  if (!overlay) return;
  overlay.classList.add("active");
  setTimeout(function () {
    overlay.classList.remove("active");
  }, 200);
}

// ============================================
// 4. OVERDRIVE
// ============================================
const overdriveBtn = document.getElementById("overdriveBtn");
if (overdriveBtn) {
  overdriveBtn.addEventListener("click", function () {
    overdriveActive = !overdriveActive;
    document.body.classList.toggle("overdrive", overdriveActive);
    overdriveBtn.textContent = overdriveActive
      ? "[ ⚡ STOP ⚡ ]"
      : "[ ⚡ OVERDRIVE ⚡ ]";
    playSound("combo");
    triggerGlitch();
    if (gameRunning) startGame();
  });
}

// ============================================
// 5. ГЕНЕРАТОР МОТИВАЦИИ
// ============================================
const phrases = [
  "«ГОРИШЬ? ОТЛИЧНО!»",
  "«СДЕЛАЙ СЕЙЧАС! ПОТОМ БУДЕТ ПОЗДНО.»",
  "«ТЫ ВЫПОЛНИЛ ЗАДАЧУ! НО ПОЧЕМУ Я ЧУВСТВУЮ ПУСТОТУ?»",
  "«ОШИБКА 404: ОТМАЗКИ НЕ НАЙДЕНЫ.»",
  "«ТВОЙ ДЕДЛАЙН — МОЯ ДОБЫЧА!»",
  "«Р-Р-Р-РАБОТАЙ!»",
  "«ГДЕ ТВОЙ ПРОГРЕСС?!»",
  "«ЛЕНЬ НЕ НАЙДЕНА. ПРОДОЛЖАЙ В ТОМ ЖЕ ДУХЕ.»",
  "«ТАЙКО СЛЕДИТ ЗА ТОБОЙ. НЕ РАССЛАБЛЯЙСЯ.»",
];

const motivationText = document.getElementById("motivationText");
const genBtn = document.getElementById("genBtn");

if (genBtn) {
  genBtn.addEventListener("click", function () {
    merchProgress.generatorsUsed++;
    const randomIndex = Math.floor(Math.random() * phrases.length);
    const fullText = phrases[randomIndex];

    motivationText.textContent = "";
    let i = 0;
    genBtn.disabled = true;
    genBtn.textContent = "ГЕНЕРАЦИЯ...";

    const interval = setInterval(function () {
      if (i < fullText.length) {
        motivationText.textContent += fullText.charAt(i);
        i++;
      } else {
        clearInterval(interval);
        genBtn.disabled = false;
        genBtn.textContent = "ПОЛУЧИТЬ ПИНОК";
      }
    }, 30);

    playSound("ding");
    triggerGlitch();
  });
}

// ============================================
// 6. МИНИ-ИГРА "ПОЙМАЙ ДЕДЛАЙН"
// ============================================
const gameCanvas = document.getElementById("gameCanvas");
const gameCtx = gameCanvas ? gameCanvas.getContext("2d") : null;
const scoreEl = document.getElementById("score");
const livesEl = document.getElementById("lives");
const comboEl = document.getElementById("combo");
const goalEl = document.getElementById("goal");
const restartBtn = document.getElementById("restartGameBtn");
const winScreen = document.getElementById("winScreen");
const winProgressBar = document.getElementById("winProgressBar");
const winProgressLabel = document.getElementById("winProgressLabel");

const player = {
  x: 300,
  y: 260,
  width: 60,
  height: 20,
  speed: 7,
};

const keys = {};
document.addEventListener("keydown", function (e) {
  keys[e.key] = true;
});
document.addEventListener("keyup", function (e) {
  keys[e.key] = false;
});

if (gameCanvas) {
  gameCanvas.addEventListener("mousemove", function (e) {
    if (!gameRunning) return;
    const rect = gameCanvas.getBoundingClientRect();
    const scaleX = gameCanvas.width / rect.width;
    const mouseX = (e.clientX - rect.left) * scaleX;
    player.x = mouseX - player.width / 2;
    if (player.x < 0) player.x = 0;
    if (player.x + player.width > gameCanvas.width)
      player.x = gameCanvas.width - player.width;
  });

  gameCanvas.addEventListener(
    "touchmove",
    function (e) {
      e.preventDefault();
      if (!gameRunning) return;
      const rect = gameCanvas.getBoundingClientRect();
      const scaleX = gameCanvas.width / rect.width;
      const touch = e.touches[0];
      const touchX = (touch.clientX - rect.left) * scaleX;
      player.x = touchX - player.width / 2;
      if (player.x < 0) player.x = 0;
      if (player.x + player.width > gameCanvas.width)
        player.x = gameCanvas.width - player.width;
    },
    { passive: false },
  );

  gameCanvas.addEventListener(
    "touchstart",
    function (e) {
      if (!gameRunning) return;
      const rect = gameCanvas.getBoundingClientRect();
      const scaleX = gameCanvas.width / rect.width;
      const touch = e.touches[0];
      const touchX = (touch.clientX - rect.left) * scaleX;
      player.x = touchX - player.width / 2;
      if (player.x < 0) player.x = 0;
      if (player.x + player.width > gameCanvas.width)
        player.x = gameCanvas.width - player.width;
    },
    { passive: true },
  );

  gameCanvas.addEventListener("click", function (e) {
    if (!gameRunning) return;
    const rect = gameCanvas.getBoundingClientRect();
    const scaleX = gameCanvas.width / rect.width;
    const clickX = (e.clientX - rect.left) * scaleX;
    player.x = clickX - player.width / 2;
    if (player.x < 0) player.x = 0;
    if (player.x + player.width > gameCanvas.width)
      player.x = gameCanvas.width - player.width;
  });
}

function spawnItem() {
  const types = [
    {
      type: "deadline",
      emoji: "📅",
      color: "#ff0044",
      speed: 2 + Math.random() * 2,
    },
    {
      type: "coffee",
      emoji: "☕",
      color: "#00ffff",
      speed: 1.5 + Math.random() * 2,
    },
    {
      type: "bug",
      emoji: "🐛",
      color: "#39ff14",
      speed: 2.5 + Math.random() * 2,
    },
    {
      type: "star",
      emoji: "⭐",
      color: "#ffff00",
      speed: 3 + Math.random() * 2,
    },
  ];
  const item = types[Math.floor(Math.random() * types.length)];
  return {
    x: Math.random() * (gameCanvas.width - 40) + 20,
    y: -30,
    width: 30,
    height: 30,
    speed: item.speed * gameSpeedMultiplier,
    emoji: item.emoji,
    type: item.type,
    color: item.color,
  };
}

function updateGame() {
  if (!gameRunning) return;

  gameSpeedMultiplier = overdriveActive ? 2.5 : 1;
  gameElapsedTime = Math.floor((Date.now() - gameStartTime) / 1000);

  if (keys["ArrowLeft"] || keys["a"] || keys["A"]) player.x -= player.speed;
  if (keys["ArrowRight"] || keys["d"] || keys["D"]) player.x += player.speed;
  if (player.x < 0) player.x = 0;
  if (player.x + player.width > gameCanvas.width)
    player.x = gameCanvas.width - player.width;

  if (comboTimer > 0) {
    comboTimer--;
    if (comboTimer <= 0) {
      combo = 1;
      updateUI();
    }
  }

  const spawnRate = overdriveActive ? 0.06 : 0.025;
  if (Math.random() < spawnRate) items.push(spawnItem());

  for (let i = items.length - 1; i >= 0; i--) {
    const item = items[i];
    item.y += item.speed;

    if (
      item.y + item.height > player.y &&
      item.y < player.y + player.height &&
      item.x + item.width > player.x &&
      item.x < player.x + player.width
    ) {
      if (item.type === "bug") {
        lives--;
        combo = 1;
        playSound("hit");
        triggerGlitch();
        if (lives <= 0) {
          gameOver();
          return;
        }
      } else {
        combo = Math.min(combo + 1, 10);
        if (combo > maxCombo) maxCombo = combo;
        comboTimer = 120;
        const points = (item.type === "star" ? 5 : 1) * combo;
        score += points;
        playSound("combo");
        if (score >= WIN_SCORE && !gameWon) {
          winGame();
          return;
        }
      }
      items.splice(i, 1);
      updateUI();
      continue;
    }
    if (item.y > gameCanvas.height) items.splice(i, 1);
  }

  drawGame();
  gameLoopId = requestAnimationFrame(updateGame);
}

function drawGame() {
  gameCtx.fillStyle = "#000";
  gameCtx.fillRect(0, 0, gameCanvas.width, gameCanvas.height);

  gameCtx.strokeStyle = overdriveActive
    ? "rgba(255, 0, 255, 0.2)"
    : "rgba(57, 255, 20, 0.1)";
  gameCtx.lineWidth = 1;
  for (let x = 0; x < gameCanvas.width; x += 30) {
    gameCtx.beginPath();
    gameCtx.moveTo(x, 0);
    gameCtx.lineTo(x, gameCanvas.height);
    gameCtx.stroke();
  }
  for (let y = 0; y < gameCanvas.height; y += 30) {
    gameCtx.beginPath();
    gameCtx.moveTo(0, y);
    gameCtx.lineTo(gameCanvas.width, y);
    gameCtx.stroke();
  }

  gameCtx.shadowBlur = 20;
  gameCtx.shadowColor = "#39ff14";
  gameCtx.fillStyle = "#39ff14";
  gameCtx.fillRect(player.x, player.y, player.width, player.height);
  gameCtx.fillStyle = "#ff00ff";
  gameCtx.fillRect(player.x + 5, player.y - 5, 10, 5);
  gameCtx.fillRect(player.x + player.width - 15, player.y - 5, 10, 5);
  gameCtx.shadowBlur = 0;

  gameCtx.font = "24px Arial";
  gameCtx.textAlign = "center";
  gameCtx.textBaseline = "middle";
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    gameCtx.shadowBlur = 15;
    gameCtx.shadowColor = item.color;
    gameCtx.fillText(
      item.emoji,
      item.x + item.width / 2,
      item.y + item.height / 2,
    );
    gameCtx.shadowBlur = 0;
  }

  gameCtx.fillStyle = "#eaffea";
  gameCtx.font = '16px "Courier New", monospace';
  gameCtx.textAlign = "left";
  gameCtx.fillText("СЧЕТ: " + score, 10, 20);
  gameCtx.fillText("ЖИЗНИ: " + "❤️".repeat(lives), 10, 45);
  if (combo > 1) {
    gameCtx.fillStyle = "#ffff00";
    gameCtx.font = 'bold 20px "Courier New", monospace';
    gameCtx.fillText("COMBO x" + combo, gameCanvas.width - 150, 30);
  }
}

function updateUI() {
  if (scoreEl) scoreEl.textContent = score;
  if (livesEl) livesEl.textContent = lives;
  if (comboEl) comboEl.textContent = "x" + combo;
  if (goalEl) goalEl.textContent = WIN_SCORE;

  const progress = Math.min((score / WIN_SCORE) * 100, 100);
  if (winProgressBar) winProgressBar.style.width = progress + "%";
  if (winProgressLabel) {
    if (score >= WIN_SCORE) {
      winProgressLabel.textContent = "🏆 ЦЕЛЬ ДОСТИГНУТА!";
      winProgressLabel.style.color = "#39ff14";
    } else {
      winProgressLabel.textContent =
        Math.min(score, WIN_SCORE) + " / " + WIN_SCORE;
    }
  }
}

function winGame() {
  gameWon = true;
  gameRunning = false;
  cancelAnimationFrame(gameLoopId);
  playSound("ding");
  triggerGlitch();

  if (winProgressBar) winProgressBar.style.width = "100%";
  if (winProgressLabel) {
    winProgressLabel.textContent = "🏆 ЦЕЛЬ ДОСТИГНУТА!";
    winProgressLabel.style.color = "#39ff14";
  }

  const winScoreEl = document.getElementById("winScore");
  const winMaxComboEl = document.getElementById("winMaxCombo");
  const winTimeEl = document.getElementById("winTime");
  const winMessageEl = document.getElementById("winMessage");

  if (winScoreEl) winScoreEl.textContent = score;
  if (winMaxComboEl) winMaxComboEl.textContent = "x" + maxCombo;
  if (winTimeEl) winTimeEl.textContent = gameElapsedTime + "с";

  const messages = [
    "Тайко гордится тобой!",
    "Ты победил прокрастинацию!",
    "Дедлайны в панике!",
    "Ты — машина продуктивности!",
    "Тайко аплодирует! 👏",
  ];
  if (winMessageEl)
    winMessageEl.textContent =
      messages[Math.floor(Math.random() * messages.length)];

  const fireworks = ["🎆", "🎇", "✨", "⭐", "💫", "🌟", "🎉", "🎊", "💥"];
  for (let i = 0; i < 30; i++) {
    setTimeout(function () {
      const el = document.createElement("div");
      el.textContent = fireworks[Math.floor(Math.random() * fireworks.length)];
      el.style.position = "fixed";
      el.style.left = Math.random() * 100 + "%";
      el.style.top = Math.random() * 100 + "%";
      el.style.fontSize = 20 + Math.random() * 40 + "px";
      el.style.pointerEvents = "none";
      el.style.zIndex = "10002";
      el.style.animation = "explode 1.5s ease-out forwards";
      document.body.appendChild(el);
      setTimeout(function () {
        el.remove();
      }, 1500);
    }, i * 100);
  }

  setTimeout(function () {
    if (winScreen) winScreen.classList.remove("hidden");
  }, 800);

  merchProgress.gameWon = true;
  merchAttempts = 0;
  console.log(
    "%c🏆 ПОБЕДА! МЕРЧ РАЗБЛОКИРОВАН!",
    "color: #ffff00; font-size: 20px; font-weight: bold;",
  );
}

function gameOver() {
  gameRunning = false;
  cancelAnimationFrame(gameLoopId);
  playSound("gameover");
  triggerGlitch();

  gameCtx.fillStyle = "rgba(0, 0, 0, 0.85)";
  gameCtx.fillRect(0, 0, gameCanvas.width, gameCanvas.height);
  gameCtx.fillStyle = "#ff0044";
  gameCtx.font = '40px "Courier New", monospace';
  gameCtx.textAlign = "center";
  gameCtx.textBaseline = "middle";
  gameCtx.shadowBlur = 20;
  gameCtx.shadowColor = "#ff0044";
  gameCtx.fillText(
    "GAME OVER",
    gameCanvas.width / 2,
    gameCanvas.height / 2 - 20,
  );
  gameCtx.shadowBlur = 0;
  gameCtx.fillStyle = "#eaffea";
  gameCtx.font = '20px "Courier New", monospace';
  gameCtx.fillText(
    "СЧЕТ: " + score,
    gameCanvas.width / 2,
    gameCanvas.height / 2 + 30,
  );
  gameCtx.fillStyle = "#ffff00";
  gameCtx.font = '16px "Courier New", monospace';
  gameCtx.fillText(
    "НУЖНО БЫЛО: " + WIN_SCORE,
    gameCanvas.width / 2,
    gameCanvas.height / 2 + 60,
  );
}

function startGame() {
  score = 0;
  lives = 3;
  combo = 1;
  maxCombo = 1;
  comboTimer = 0;
  items = [];
  gameWon = false;
  gameRunning = true;
  gameStartTime = Date.now();
  gameElapsedTime = 0;
  player.x = gameCanvas.width / 2 - player.width / 2;
  if (winScreen) winScreen.classList.add("hidden");
  updateUI();
  if (gameLoopId) cancelAnimationFrame(gameLoopId);
  gameLoopId = requestAnimationFrame(updateGame);
}

if (restartBtn) {
  restartBtn.addEventListener("click", function () {
    merchProgress.gamesPlayed++;
    startGame();
  });
}

const playAgainBtn = document.getElementById("playAgainBtn");
if (playAgainBtn) {
  playAgainBtn.addEventListener("click", function () {
    if (winScreen) winScreen.classList.add("hidden");
    startGame();
    playSound("ding");
  });
}

const claimMerchBtn = document.getElementById("claimMerchBtn");
if (claimMerchBtn) {
  claimMerchBtn.addEventListener("click", function () {
    if (winScreen) winScreen.classList.add("hidden");
    document.querySelector(".merch").scrollIntoView({ behavior: "smooth" });
    playSound("ding");
    triggerGlitch();
    setTimeout(function () {
      showTrollToast(
        {
          title: "🎉 ТЫ ВЫИГРАЛ!",
          text: "Ладно, держи свой мерч. Ты это заслужил! 🏆",
          need: "ПОБЕДА",
        },
        { current: 1, need: 1 },
      );
    }, 800);
  });
}

// Запуск мини-игры через IntersectionObserver с fallback
if (gameCanvas) {
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (
            entry.isIntersecting &&
            !gameRunning &&
            score === 0 &&
            lives === 3 &&
            !gameWon
          ) {
            startGame();
          }
        });
      },
      { threshold: 0.5 },
    );
    observer.observe(document.getElementById("minigame"));
  } else {
    gameCanvas.addEventListener("click", function () {
      if (!gameRunning && !gameWon) startGame();
    });
    console.log(
      "⚠️ IntersectionObserver не поддерживается — игра запустится по клику на канвас.",
    );
  }
}

// ============================================
// 7. КНОПКА "НАЧАТЬ"
// ============================================
const startBtn = document.getElementById("startBtn");
if (startBtn) {
  startBtn.addEventListener("click", function () {
    document.getElementById("roles").scrollIntoView({ behavior: "smooth" });
    playSound("ding");
    triggerGlitch();
  });
}

// ============================================
// 8. ТРОЛЛИНГ МЕРЧА
// ============================================
const merchJokes = [
  {
    title: "АХАХА, А ТЫ МНЕ ЧТО?",
    text: "Мерч ему захотелось... Иди работай, программист недоделанный! 😂",
    need: "ПОБЕДИ В МИНИ-ИГРЕ (300 очков)",
  },
  {
    title: "НЕ-А, ДРУЖОК!",
    text: 'Футболка "Вперёд!"? Сначала САМ вперёд, а потом мерч проси! 🏃‍♂️💨',
    need: "ПОБЕДИ В МИНИ-ИГРЕ (300 очков)",
  },
  {
    title: "МЕЧТАЙ, МЕЧТАЙ...",
    text: "Мерч за просто так? Я что, благотворительный фонд? Иди дедлайн закрывай! 📅🔥",
    need: "ПОБЕДИ В МИНИ-ИГРЕ (300 очков)",
  },
  {
    title: "ОШИБКА 404: МЕРЧ НЕ НАЙДЕН",
    text: "Ты хотел халяву? Получи ERROR 404! Ха-ха-ха! 😈",
    need: "ПОБЕДИ В МИНИ-ИГРЕ (300 очков)",
  },
  {
    title: "ТАЙКО СМЕЁТСЯ НАД ТОБОЙ",
    text: "Ха-ха-ха! Мерч ему! Иди код пиши, а не кнопки тыкай! 🖱️😂",
    need: "ПОБЕДИ В МИНИ-ИГРЕ (300 очков)",
  },
  {
    title: "ИДИ РАБОТАЙ!",
    text: "Мерч? МЕРЧ?! Сначала 300 очков набери, потом поговорим! 💻⚡",
    need: "ПОБЕДИ В МИНИ-ИГРЕ (300 очков)",
  },
  {
    title: "ТЕРПЕНИЕ, ДРУГ!",
    text: "Всё будет, но потом. Сначала — победа, потом — футболка! 👕",
    need: "ПОБЕДИ В МИНИ-ИГРЕ (300 очков)",
  },
  {
    title: "Э-Э-Э, НЕ ТАК БЫСТРО!",
    text: "Мерч не убежит. А вот дедлайн — убежит, если не поработаешь! 🏃‍♂️💨",
    need: "ПОБЕДИ В МИНИ-ИГРЕ (300 очков)",
  },
  {
    title: "🎉 ОГО! ТЫ ВЫИГРАЛ!",
    text: "Молодец! Держи свой мерч! 🏆... ШУТКА! АХАХАХА! 😂😂😂",
    need: "ОБМАНУЛИ ДУРАКА НА ЧЕТЫРЕ КУЛАКА!",
  },
  {
    title: "🏆 ПОБЕДА!",
    text: "Ты справился! Мерч твой!... НО НЕТ! Иди ещё поиграй! 😈",
    need: "ОБМАНУЛИ!",
  },
  {
    title: "😈 АХАХА, ЛОХ!",
    text: "Думал выиграл — и мерч твой? НАИВНЫЙ! Мерч не дам! 😂",
    need: "ОБМАНУЛИ ДУРАКА НА ЧЕТЫРЕ КУЛАКА!",
  },
  {
    title: "🎊 ПОЗДРАВЛЯЮ!",
    text: "Ты выиграл! Вот твой мерч! ...Ой, он закончился. Бывает! 🤷‍♂️",
    need: "ОБМАНУЛИ!",
  },
  {
    title: "💀 ЖЁСТКО!",
    text: "Выиграл, думал молодец? А мерч — ВОТ ТАК ВОТ! НЕ ДАМ! АХАХА! 😂",
    need: "ОБМАНУЛИ ДУРАКА!",
  },
  {
    title: "🤡 ТЫ ЧТО, ПОВЕРИЛ?",
    text: "Реально думал, что я дам мерч? Ты что, первый день тут? 😂😂😂",
    need: "ОБМАНУЛИ!",
  },
  {
    title: "🚫 МЕРЧ ЗАКОНЧИЛСЯ!",
    text: "Ой, какая жалость! Именно когда ты выиграл — мерч закончился! 😈",
    need: "СОВПAДЕНИЕ? НЕ ДУМАЮ!",
  },
  {
    title: "💸 ТЫ ЗАБЫЛ ЗАПЛАТИТЬ!",
    text: "Мерч бесплатный? АХАХА! С тебя 9999 рублей! Шутка... но мерч всё равно не дам! 😂",
    need: "ОБМАНУЛИ!",
  },
  {
    title: "🎭 КОНЕЦ ИГРЫ!",
    text: "Ты прошёл игру! Но мерч — это DLC за 9999₽! АХАХА! 😈",
    need: "ОБМАНУЛИ ДУРАКА!",
  },
];

let winJokeIndex = 0;

function showTrollToast(joke, progress) {
  const old = document.querySelector(".troll-toast");
  if (old) old.remove();

  const toast = document.createElement("div");
  toast.className = "troll-toast";
  toast.innerHTML =
    '<div class="toast-title">' +
    joke.title +
    "</div>" +
    "<div>" +
    joke.text +
    "</div>" +
    '<div class="toast-progress">' +
    (progress.current !== undefined
      ? "📊 ПРОГРЕСС: " + progress.current + " / " + progress.need + "<br>"
      : "") +
    "💡 НУЖНО: " +
    joke.need +
    "<br>" +
    "😈 ПОПЫТОК ПОЛУЧИТЬ МЕРЧ: " +
    merchAttempts +
    "</div>";

  document.body.appendChild(toast);
  setTimeout(function () {
    toast.classList.add("show");
  }, 10);
  setTimeout(function () {
    toast.classList.remove("show");
    setTimeout(function () {
      toast.remove();
    }, 400);
  }, 4500);
}

function shakeScreen() {
  document.body.classList.add("merch-shake");
  setTimeout(function () {
    document.body.classList.remove("merch-shake");
  }, 400);
}

document.querySelectorAll(".merch-btn").forEach(function (btn, index) {
  btn.addEventListener("click", function (e) {
    e.preventDefault();
    playSound("troll");
    shakeScreen();
    triggerGlitch();

    merchAttempts++;

    if (merchProgress.gameWon) {
      const winJokes = merchJokes.slice(8);
      const joke = winJokes[winJokeIndex % winJokes.length];
      winJokeIndex++;

      showTrollToast(joke, { current: undefined, need: undefined });

      btn.textContent = "😈 ОБМАНУЛИ!";
      btn.style.background = "var(--red, #ff0044)";
      btn.style.color = "var(--text, #eaffea)";

      setTimeout(function () {
        btn.textContent = "ЗАБРАТЬ";
        btn.style.background = "";
        btn.style.color = "";
      }, 1500);

      if (merchAttempts >= 3) {
        setTimeout(function () {
          showTrollToast(
            {
              title: "😂😂😂 АХАХАХА!",
              text:
                "Ты нажал " +
                merchAttempts +
                " раз после победы! Реально думал, что дам? НАИВНЫЙ! Иди ещё поиграй!",
              need: "ОБМАНУЛИ ДУРАКА НА ЧЕТЫРЕ КУЛАКА!",
            },
            { current: undefined, need: undefined },
          );
        }, 4700);
      }

      if (merchAttempts >= 10) {
        document.body.classList.add("mode-dragon");
        setTimeout(function () {
          document.body.classList.remove("mode-dragon");
        }, 2000);

        setTimeout(function () {
          showTrollToast(
            {
              title: "😤 ТАЙКО В ЯРОСТИ!",
              text:
                merchAttempts +
                " РАЗ! МЕРЧ НЕ ДАМ! ХВАТИТ ТЫКАТЬ! УЧИСЬ КОДИТЬ! 🔥",
              need: "ОБМАНУЛИ ДУРАКА!",
            },
            { current: undefined, need: undefined },
          );
        }, 9500);
      }

      return;
    }

    const jokeIndex = index % 8;
    const joke = merchJokes[jokeIndex];
    showTrollToast(joke, { current: score, need: WIN_SCORE });

    if (merchAttempts >= 5 && merchAttempts % 3 === 0) {
      setTimeout(function () {
        showTrollToast(
          {
            title: "😤 ТАЙКО ЗЛИТСЯ!",
            text:
              "Ты нажал " +
              merchAttempts +
              " раз! Мерч от этого не появится! ИДИ ИГРАЙ!",
            need: "ПОБЕДИ В МИНИ-ИГРЕ",
          },
          { current: score, need: WIN_SCORE },
        );
      }, 4700);
    }

    if (merchAttempts >= 10) {
      document.body.classList.add("mode-dragon");
      setTimeout(function () {
        document.body.classList.remove("mode-dragon");
      }, 1000);
    }
  });
});

// ============================================
// 9. ИНИЦИАЛИЗАЦИЯ
// ============================================
console.log(
  "%c🎮 TAYKO.EXE // ACID MODE",
  "color: #39ff14; font-size: 20px; font-weight: bold;",
);
console.log(
  "%c⚡ OVERDRIVE: нажми кнопку для ускорения!",
  "color: #ff00ff; font-size: 14px;",
);
console.log("%c🐉 Режимы: normal, dragon, robot, saboteur", "color: #00ffff;");
console.log(
  "%c💥 Комбо-система: лови подряд для множителя!",
  "color: #ffff00;",
);
console.log(
  "%c😈 МЕРЧ: НЕ ДАСТ НИЧЕГО! ДАЖЕ ЕСЛИ ВЫИГРАЕШЬ! АХАХА!",
  "color: #ff0044; font-size: 16px; font-weight: bold;",
);
console.log(
  "%c🏆 ЦЕЛЬ: набери 300 очков... но мерч всё равно не получишь! 😂",
  "color: #ff8800; font-size: 14px;",
);
// ============================================
// 10. ПРОВЕРКА СТАРОГО БРАУЗЕРА
// ============================================
(function checkBrowser() {
  // Проверяем поддержку ключевых фишек
  const supportsBackdrop =
    CSS.supports("backdrop-filter", "blur(5px)") ||
    CSS.supports("-webkit-backdrop-filter", "blur(5px)");
  const supportsVars = CSS.supports("--test", "1");
  const supportsBlend = CSS.supports("mix-blend-mode", "screen");
  const supportsClip = CSS.supports(
    "clip-path",
    "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
  );

  // Если хоть что-то не поддерживается — показываем баннер
  if (!supportsBackdrop || !supportsVars || !supportsBlend || !supportsClip) {
    const warning = document.getElementById("oldBrowserWarning");
    if (warning) {
      warning.classList.remove("hidden");
      console.log("⚠️ Старый браузер! Некоторые эффекты не работают.");
    }
  }

  // Отдельно проверяем AudioContext (Safari)
  const hasAudio = !!(window.AudioContext || window.webkitAudioContext);
  if (!hasAudio) {
    console.log("⚠️ Звуки не работают — браузер не поддерживает AudioContext.");
  }
})();
