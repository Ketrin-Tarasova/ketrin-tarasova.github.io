document.addEventListener("DOMContentLoaded", () => {
  // ============================================
  // ХЕЛПЕРЫ
  // ============================================
  const $ = (id) => document.getElementById(id);
  function safeSet(el, prop, value) {
    if (el) el[prop] = value;
  }

  const DEV_PASSWORD = "qwerqwer1234";

  // ============================================
  // 1. НАВИГАЦИЯ И МОДАЛКИ
  // ============================================
  const startBtn = $("startBtn");
  const playerNameInput = $("playerName");
  const introSection = $("intro-section");
  const storySection = $("story-section");
  const gameSection = $("game-section");
  const finalSection = $("final-section");
  const continueToGameBtn = $("continueToGameBtn");
  const glitchOverlay = $("glitchOverlay");

  const modalOverlay = document.createElement("div");
  modalOverlay.className = "modal-overlay";
  modalOverlay.innerHTML = `
        <div class="modal-box">
            <div class="modal-title">[ ОШИБКА ДОСТУПА ]</div>
            <div class="modal-text">ВВЕДИТЕ ИМЯ СЛАВА</div>
            <button class="modal-close-btn" id="closeModalBtn">ПОНЯЛ</button>
        </div>
    `;
  document.body.appendChild(modalOverlay);

  const customAlert = document.createElement("div");
  customAlert.className = "custom-alert";
  customAlert.id = "customAlert";
  customAlert.innerHTML = `
        <h3 id="alertTitle">УСПЕХ!</h3>
        <p id="alertText">Вы справились!</p>
        <button id="alertBtn">ОК</button>
    `;
  document.body.appendChild(customAlert);

  const alertBtn = $("alertBtn");
  let alertCallback = null;

  function showCustomAlert(title, text, callback) {
    safeSet($("alertTitle"), "textContent", title);
    safeSet($("alertText"), "textContent", text);
    customAlert.classList.add("show");
    alertCallback = callback;
  }

  if (alertBtn) {
    alertBtn.addEventListener("click", () => {
      customAlert.classList.remove("show");
      if (alertCallback) alertCallback();
      alertCallback = null;
    });
  }

  function showErrorModal() {
    modalOverlay.classList.add("active");
    if (playerNameInput) {
      playerNameInput.style.borderColor = "#ff0044";
      playerNameInput.style.boxShadow = "0 0 20px #ff0044";
      playerNameInput.value = "";
      playerNameInput.placeholder = "ВВЕДИТЕ ИМЯ СЛАВА";
    }
  }

  const closeModalBtn = $("closeModalBtn");
  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", () => {
      modalOverlay.classList.remove("active");
      if (playerNameInput) {
        playerNameInput.style.borderColor = "var(--neon-cyan)";
        playerNameInput.style.boxShadow = "none";
        playerNameInput.placeholder = "Введи имя Слава...";
        playerNameInput.focus();
      }
    });
  }

  // ============================================
  // МОДАЛКА ВВОДА ПАРОЛЯ РАЗРАБОТЧИКА
  // ============================================
  const devPasswordModal = document.createElement("div");
  devPasswordModal.className = "modal-overlay";
  devPasswordModal.innerHTML = `
        <div class="modal-box" style="border-color: var(--neon-cyan); box-shadow: 0 0 50px var(--neon-cyan), 10px 10px 0 var(--neon-green);">
            <div class="modal-title" style="color: var(--neon-cyan);">[ 🔒 DEV-ДОСТУП ]</div>
            <div class="modal-text" style="font-size: 0.95rem; color: #aaa;">
                Введите пароль разработчика, чтобы пропустить этап:
            </div>
            <input type="password" id="devPasswordInput"
                placeholder="Пароль..."
                style="width:100%;max-width:300px;margin:15px auto;display:block;padding:12px;
                       background:rgba(0,243,255,0.05);border:2px solid var(--neon-cyan);
                       color:var(--neon-cyan);font-family:var(--font);font-size:1rem;outline:none;" />
            <div id="devPasswordError" style="color:#ff0044;min-height:20px;font-size:0.85rem;margin-bottom:10px;"></div>
            <button class="modal-close-btn" id="devPasswordConfirm">ПОДТВЕРДИТЬ</button>
            <button class="modal-close-btn" id="devPasswordCancel"
                style="margin-left:10px;border-color:#666;color:#888;">ОТМЕНА</button>
        </div>
    `;
  document.body.appendChild(devPasswordModal);

  let devPasswordCallback = null;

  function askDevPassword(onSuccess) {
    devPasswordCallback = onSuccess;
    devPasswordModal.classList.add("active");
    const input = $("devPasswordInput");
    const err = $("devPasswordError");
    if (err) err.textContent = "";
    if (input) {
      input.value = "";
      setTimeout(() => input.focus(), 50);
    }
  }

  function closeDevPasswordModal() {
    devPasswordModal.classList.remove("active");
    const input = $("devPasswordInput");
    if (input) input.value = "";
    devPasswordCallback = null;
  }

  const devPasswordConfirm = $("devPasswordConfirm");
  const devPasswordCancel = $("devPasswordCancel");
  const devPasswordInput = $("devPasswordInput");

  if (devPasswordConfirm) {
    devPasswordConfirm.addEventListener("click", () => {
      const code = (devPasswordInput?.value || "").trim();
      const err = $("devPasswordError");
      if (code === DEV_PASSWORD) {
        playSuccessSound();
        if (err) {
          err.textContent = "✅ ДОСТУП РАЗРЕШЁН";
          err.style.color = "var(--neon-green)";
        }
        const cb = devPasswordCallback;
        setTimeout(() => {
          closeDevPasswordModal();
          if (cb) cb();
        }, 400);
      } else {
        playErrorSound();
        if (err) {
          err.textContent = "❌ НЕВЕРНЫЙ ПАРОЛЬ";
          err.style.color = "#ff0044";
        }
      }
    });
  }

  if (devPasswordCancel) {
    devPasswordCancel.addEventListener("click", () => {
      playClickSound();
      closeDevPasswordModal();
    });
  }

  if (devPasswordInput) {
    devPasswordInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") devPasswordConfirm?.click();
    });
  }

  // ============================================
  // ЗВУКИ
  // ============================================
  function playTone(freqStart, freqEnd, dur, wave = "sine", vol = 0.1) {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = wave;
      const t = ctx.currentTime;
      osc.frequency.setValueAtTime(freqStart, t);
      if (freqEnd) osc.frequency.exponentialRampToValueAtTime(freqEnd, t + dur);
      gain.gain.setValueAtTime(vol, t);
      gain.gain.exponentialRampToValueAtTime(0.01, t + dur);
      osc.start();
      osc.stop(t + dur);
    } catch (e) {}
  }

  function playClickSound() {
    playTone(600, 300, 0.05, "sine", 0.08);
  }
  function playSuccessSound() {
    playTone(440, 660, 0.3, "triangle", 0.1);
  }
  function playErrorSound() {
    playTone(150, null, 0.2, "sawtooth", 0.08);
  }
  function playSoundEffect(type) {
    if (type === "jump") playTone(300, 600, 0.1, "square", 0.05);
    else if (type === "hit") playTone(100, null, 0.2, "sawtooth", 0.08);
    else if (type === "powerup") playTone(400, 800, 0.15, "sine", 0.08);
    else if (type === "shoot") playTone(600, 200, 0.1, "square", 0.05);
  }

  // ============================================
  // 2. ПЕРЕХОДЫ
  // ============================================
  if (startBtn) {
    startBtn.addEventListener("click", () => {
      const name = (playerNameInput?.value || "").trim();
      if (name.toLowerCase() !== "слава") {
        playErrorSound();
        showErrorModal();
        return;
      }
      playClickSound();
      glitchOverlay?.classList.add("active");
      setTimeout(() => {
        glitchOverlay?.classList.remove("active");
        if (introSection) introSection.style.display = "none";
        if (storySection) storySection.style.display = "flex";
      }, 300);
    });
  }

  if (playerNameInput) {
    playerNameInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") startBtn?.click();
    });
  }

  if (continueToGameBtn) {
    continueToGameBtn.addEventListener("click", () => {
      playClickSound();
      glitchOverlay?.classList.add("active");
      setTimeout(() => {
        glitchOverlay?.classList.remove("active");
        if (storySection) storySection.style.display = "none";
        if (gameSection) gameSection.style.display = "flex";
      }, 300);
    });
  }

  // ============================================
  // 3. ПИКСЕЛЬНЫЙ РЕДАКТОР
  // ============================================
  const pixelCanvas = $("pixelCanvas");
  const pixelCtx = pixelCanvas ? pixelCanvas.getContext("2d") : null;

  if (pixelCanvas && pixelCtx) {
    const gridSize = 16;
    const cellSize = pixelCanvas.width / gridSize;
    let currentColor = "#000000";
    let currentTool = "brush";
    let isDrawing = false;
    let isHintActive = false;
    let correctPixels = 0;
    let totalPixels = 0;
    let filledState = Array(gridSize)
      .fill(null)
      .map(() => Array(gridSize).fill(false));

    let bgAnimFrame = null;
    let rainDrops = [];

    const palette = [
      { color: "#000000", name: "Черный" },
      { color: "#ffffff", name: "Белый" },
      { color: "#39ff14", name: "Зеленый" },
      { color: "#333333", name: "Темно-серый" },
      { color: "#e0ac69", name: "Кожа" },
    ];
    const templateColors = {
      0: "#0a121c",
      1: "#ffffff",
      2: "#39ff14",
      3: "#333333",
      4: "#000000",
      5: "#e0ac69",
    };

    const template = [
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 3, 3, 3, 3, 3, 3, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 3, 3, 3, 3, 3, 3, 3, 3, 0, 0, 0, 0],
      [0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 1, 3, 0, 0, 0, 0],
      [0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 1, 3, 0, 0, 0, 0],
      [0, 0, 0, 0, 3, 1, 4, 1, 1, 4, 1, 3, 0, 0, 0, 0],
      [0, 0, 0, 0, 3, 1, 4, 1, 1, 4, 1, 3, 0, 0, 0, 0],
      [0, 0, 0, 0, 3, 1, 1, 5, 5, 1, 1, 3, 0, 0, 0, 0],
      [0, 0, 0, 0, 3, 1, 1, 1, 1, 1, 1, 3, 0, 0, 0, 0],
      [0, 0, 0, 0, 3, 1, 1, 4, 4, 1, 1, 3, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 3, 1, 1, 1, 1, 3, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 3, 3, 3, 3, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 2, 2, 2, 2, 2, 2, 2, 2, 0, 0, 0, 0],
      [0, 0, 0, 0, 2, 2, 2, 2, 2, 2, 2, 2, 0, 0, 0, 0],
      [0, 0, 0, 0, 2, 2, 2, 2, 2, 2, 2, 2, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    ];

    template.forEach((row) =>
      row.forEach((cell) => {
        if (cell !== 0) totalPixels++;
      }),
    );

    const paletteGrid = $("paletteGrid");
    if (paletteGrid) {
      palette.forEach((item, index) => {
        const swatch = document.createElement("div");
        swatch.className = "color-swatch";
        swatch.style.backgroundColor = item.color;
        swatch.title = item.name;
        if (index === 0) swatch.classList.add("active");
        swatch.addEventListener("click", () => {
          document
            .querySelectorAll(".color-swatch")
            .forEach((s) => s.classList.remove("active"));
          swatch.classList.add("active");
          currentColor = item.color;
        });
        paletteGrid.appendChild(swatch);
      });
    }

    const toolBrush = $("toolBrush");
    const toolEraser = $("toolEraser");
    toolBrush?.addEventListener("click", () => {
      currentTool = "brush";
      toolBrush.classList.add("active");
      toolEraser?.classList.remove("active");
    });
    toolEraser?.addEventListener("click", () => {
      currentTool = "eraser";
      toolEraser.classList.add("active");
      toolBrush?.classList.remove("active");
    });

    $("hintBtn")?.addEventListener("click", () => {
      isHintActive = !isHintActive;
      const btn = $("hintBtn");
      if (isHintActive) {
        btn.textContent = "👁 СКРЫТЬ";
        btn.style.color = "var(--neon-green)";
        btn.style.borderColor = "var(--neon-green)";
      } else {
        btn.textContent = "👁 ПОДСКАЗКА";
        btn.style.color = "#ff00ff";
        btn.style.borderColor = "#ff00ff";
      }
    });

    function initRain() {
      rainDrops = [];
      for (let i = 0; i < 25; i++) {
        rainDrops.push({
          x: Math.random() * pixelCanvas.width,
          y: Math.random() * pixelCanvas.height,
          speed: 2 + Math.random() * 4,
          length: 20 + Math.random() * 40,
          color: Math.random() > 0.5 ? "#00f3ff" : "#ff00ff",
        });
      }
    }
    initRain();

    function drawBackground() {
      pixelCtx.fillStyle = "#050a0f";
      pixelCtx.fillRect(0, 0, pixelCanvas.width, pixelCanvas.height);
      pixelCtx.fillStyle = "#0a121c";
      const bW = 64,
        bH = 32;
      for (let y = 0; y < pixelCanvas.height; y += bH) {
        const offset = (Math.floor(y / bH) % 2) * (bW / 2);
        for (let x = -bW; x < pixelCanvas.width; x += bW) {
          pixelCtx.fillRect(x + offset + 2, y + 2, bW - 4, bH - 4);
        }
      }

      const cx = pixelCanvas.width / 2;
      const cy = pixelCanvas.height / 2 + 40;
      pixelCtx.shadowBlur = 20;
      pixelCtx.shadowColor = "#39ff14";
      pixelCtx.fillStyle = "#39ff14";
      pixelCtx.fillRect(cx - 24, cy - 160, 48, 140);
      pixelCtx.fillStyle = "#fff";
      pixelCtx.fillRect(cx - 20, cy - 160, 8, 140);
      pixelCtx.shadowColor = "#00f3ff";
      pixelCtx.fillStyle = "#00f3ff";
      pixelCtx.fillRect(cx - 70, cy - 20, 50, 50);
      pixelCtx.fillRect(cx + 20, cy - 20, 50, 50);
      pixelCtx.fillStyle = "#fff";
      pixelCtx.fillRect(cx - 60, cy - 10, 15, 15);
      pixelCtx.fillRect(cx + 30, cy - 10, 15, 15);
      pixelCtx.shadowBlur = 0;

      pixelCtx.globalAlpha = 0.6;
      rainDrops.forEach((drop) => {
        pixelCtx.fillStyle = drop.color;
        for (let i = 0; i < drop.length; i += 8) {
          pixelCtx.fillRect(drop.x, drop.y + i, 4, 8);
        }
      });
      pixelCtx.globalAlpha = 1.0;
    }

    function animateRain() {
      if (gameSection.style.display === "none") {
        bgAnimFrame = requestAnimationFrame(animateRain);
        return;
      }
      rainDrops.forEach((drop) => {
        drop.y += drop.speed;
        if (drop.y > pixelCanvas.height) {
          drop.y = -drop.length;
          drop.x = Math.random() * pixelCanvas.width;
        }
      });
      drawScene();
      bgAnimFrame = requestAnimationFrame(animateRain);
    }

    function drawScene() {
      drawBackground();
      for (let y = 0; y < gridSize; y++) {
        for (let x = 0; x < gridSize; x++) {
          const cellType = template[y][x];
          if (cellType !== 0) {
            if (filledState[y][x]) {
              pixelCtx.fillStyle = templateColors[cellType];
              pixelCtx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
              pixelCtx.strokeStyle = "rgba(0, 0, 0, 0.5)";
              pixelCtx.lineWidth = 1;
              pixelCtx.strokeRect(
                x * cellSize,
                y * cellSize,
                cellSize,
                cellSize,
              );
            } else if (isHintActive) {
              pixelCtx.fillStyle = "#ff0044";
              pixelCtx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
              pixelCtx.fillStyle = "#fff";
              pixelCtx.font = "bold 16px monospace";
              pixelCtx.textAlign = "center";
              pixelCtx.textBaseline = "middle";
              pixelCtx.fillText(
                "!",
                x * cellSize + cellSize / 2,
                y * cellSize + cellSize / 2,
              );
            } else {
              pixelCtx.fillStyle = "rgba(5, 10, 15, 0.6)";
              pixelCtx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
            }
          }
        }
      }
      pixelCtx.strokeStyle = "rgba(255, 255, 255, 0.1)";
      pixelCtx.lineWidth = 1;
      for (let i = 0; i <= gridSize; i++) {
        pixelCtx.beginPath();
        pixelCtx.moveTo(i * cellSize, 0);
        pixelCtx.lineTo(i * cellSize, pixelCanvas.height);
        pixelCtx.stroke();
        pixelCtx.beginPath();
        pixelCtx.moveTo(0, i * cellSize);
        pixelCtx.lineTo(pixelCanvas.width, i * cellSize);
        pixelCtx.stroke();
      }
    }

    function updateProgress() {
      const percent = totalPixels
        ? Math.round((correctPixels / totalPixels) * 100)
        : 0;
      const pb = $("progressBar");
      const pt = $("progressText");
      if (pb) pb.style.width = percent + "%";
      if (pt) pt.textContent = percent + "%";

      if (correctPixels >= totalPixels && totalPixels > 0) {
        playSuccessSound();
        showCustomAlert(
          "ПОБЕДА!",
          "Ты раскрасил Славу! Путь домой открыт!",
          () => {
            playClickSound();
            glitchOverlay?.classList.add("active");
            setTimeout(() => {
              glitchOverlay?.classList.remove("active");
              if (gameSection) gameSection.style.display = "none";
              if (citySection) citySection.style.display = "flex";
              startCityGame(false);
            }, 300);
          },
        );
      }
    }

    function handleCanvasClick(e) {
      const rect = pixelCanvas.getBoundingClientRect();
      const scaleX = pixelCanvas.width / rect.width;
      const scaleY = pixelCanvas.height / rect.height;
      const clickX = (e.clientX - rect.left) * scaleX;
      const clickY = (e.clientY - rect.top) * scaleY;
      const gridX = Math.floor(clickX / cellSize);
      const gridY = Math.floor(clickY / cellSize);

      if (gridX >= 0 && gridX < gridSize && gridY >= 0 && gridY < gridSize) {
        const requiredType = template[gridY][gridX];
        if (requiredType === 0) return;
        if (currentTool === "eraser") {
          if (filledState[gridY][gridX]) {
            filledState[gridY][gridX] = false;
            correctPixels = Math.max(0, correctPixels - 1);
            updateProgress();
          }
          return;
        }
        if (currentColor === templateColors[requiredType]) {
          if (!filledState[gridY][gridX]) {
            filledState[gridY][gridX] = true;
            correctPixels++;
            updateProgress();
            playClickSound();
          }
        } else {
          playErrorSound();
        }
      }
    }

    pixelCanvas.addEventListener("mousedown", (e) => {
      isDrawing = true;
      handleCanvasClick(e);
    });
    pixelCanvas.addEventListener("mousemove", (e) => {
      if (isDrawing && currentTool === "brush") handleCanvasClick(e);
    });
    pixelCanvas.addEventListener("mouseup", () => (isDrawing = false));
    pixelCanvas.addEventListener("mouseleave", () => (isDrawing = false));

    $("clearArtBtn")?.addEventListener("click", () => {
      filledState = Array(gridSize)
        .fill(null)
        .map(() => Array(gridSize).fill(false));
      correctPixels = 0;
      updateProgress();
      playClickSound();
    });

    $("devSkipBtn")?.addEventListener("click", () => {
      askDevPassword(() => {
        showCustomAlert(
          "РЕЖИМ РАЗРАБОТЧИКА",
          "Этап раскраски пропущен. Слава уже готов ехать домой!",
          () => {
            glitchOverlay?.classList.add("active");
            setTimeout(() => {
              glitchOverlay?.classList.remove("active");
              if (gameSection) gameSection.style.display = "none";
              if (citySection) citySection.style.display = "flex";
              startCityGame(false);
            }, 300);
          },
        );
      });
    });

    if (bgAnimFrame) cancelAnimationFrame(bgAnimFrame);
    animateRain();
    updateProgress();
  }

  // ============================================
  // 4. ГОРОД (Игра на самокате)
  // ============================================
  const citySection = $("city-section");
  const cityCanvas = $("cityCanvas");
  const cityCtx = cityCanvas ? cityCanvas.getContext("2d") : null;
  const stopRideBtn = $("stopRideBtn");
  const startCityBtn = $("startCityBtn");
  const devSkipCityBtn = $("devSkipCityBtn");
  const secretCodeSection = $("secret-code-section");
  const jumpHint = $("jumpHint");
  const livesDisplay = $("livesDisplay");
  const scoreDisplay = $("scoreDisplay");
  const powerupDisplay = $("powerupDisplay");
  const secretModeBtnFinal = $("secretModeBtnFinal");

  let cityAnimationId = null;
  let isCityRunning = false;
  let isInfiniteMode = false;
  let enemiesToWin = 100;

  const GROUND_Y = 320;
  const PLAYER_X = 100;
  const PLAYER_SPRITE_SCALE = 3;
  const PLAYER_SPRITE_SIZE = 16;
  const PLAYER_VISUAL_SIZE = PLAYER_SPRITE_SIZE * PLAYER_SPRITE_SCALE;
  const GAME_SPEED = 1.5;

  let player = { y: 0, vy: 0, isJumping: false };
  let lives = 9;
  let enemiesKilled = 0;

  let enemies = [],
    powerups = [],
    bullets = [],
    particles = [];
  let effectTimers = { overdrive: 0, slow: 0, bullets: 0 };
  const EFFECT_DURATION = 300;
  let bgOffset1 = 0,
    bgOffset2 = 0,
    bgOffset3 = 0,
    roadOffset = 0;

  function updateLivesHUD() {
    if (!livesDisplay) return;
    livesDisplay.textContent =
      "❤️".repeat(Math.max(0, lives)) + "🖤".repeat(Math.max(0, 9 - lives));
  }
  function updateScoreHUD() {
    if (!scoreDisplay) return;
    scoreDisplay.textContent = `ВРАГИ: ${enemiesKilled} / ${enemiesToWin}`;
  }

  function spawnEnemy() {
    if (Math.random() < 0.05 && enemies.length < 4) {
      const types = [
        { w: 45, h: 45, color: "#ff0044", speed: 3 },
        { w: 40, h: 40, color: "#ff8800", speed: 4 },
        { w: 50, h: 40, color: "#00ff88", speed: 2 },
      ];
      const type = types[Math.floor(Math.random() * types.length)];
      let tooClose = false;
      enemies.forEach((e) => {
        if (Math.abs(e.x - 850) < 150) tooClose = true;
      });
      if (!tooClose) {
        enemies.push({
          x: 850,
          y: GROUND_Y - type.h + 10,
          w: type.w,
          h: type.h,
          color: type.color,
          speed: type.speed,
          hp: 1,
        });
      }
    }
  }

  function spawnPowerup() {
    if (Math.random() < 0.02) {
      const colors = ["#ff0000", "#00ff00", "#ffff00", "#007bff", "#ff1493"];
      const color = colors[Math.floor(Math.random() * colors.length)];
      const yPos =
        color === "#ff1493"
          ? GROUND_Y - 60
          : GROUND_Y - 150 - Math.random() * 50;
      powerups.push({ x: 850, y: yPos, w: 15, h: 30, color });
    }
  }

  function createParticles(x, y, color, count = 10) {
    if (particles.length > 300) return;
    for (let i = 0; i < count; i++) {
      particles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 8,
        vy: (Math.random() - 0.5) * 8,
        life: 1.0,
        color,
      });
    }
  }

  function onJumpOrShoot() {
    if (!isCityRunning) return;
    if (!player.isJumping) {
      player.isJumping = true;
      player.vy = -15;
      playSoundEffect("jump");
      if (jumpHint) jumpHint.classList.add("hidden");
    }
    if (effectTimers.bullets > 0) {
      bullets.push({
        x: PLAYER_X + 40,
        y: GROUND_Y + player.y + 18,
        w: 12,
        h: 8,
      });
      playSoundEffect("shoot");
    }
  }

  document.addEventListener("keydown", (e) => {
    if (!isCityRunning) return;
    if (e.code === "Space") {
      e.preventDefault();
      onJumpOrShoot();
    }
  });

  function updateCity() {
    if (!isCityRunning) return;
    if (player.isJumping) {
      player.vy += 0.55;
      player.y += player.vy;
      if (player.y >= 0) {
        player.y = 0;
        player.vy = 0;
        player.isJumping = false;
      }
    }

    const effectMult =
      effectTimers.overdrive > 0 ? 2 : effectTimers.slow > 0 ? 0.5 : 1;
    const speedMult = effectMult * GAME_SPEED;
    bgOffset1 -= 0.5 * speedMult;
    bgOffset2 -= 1 * speedMult;
    bgOffset3 -= 2 * speedMult;
    roadOffset -= 5 * speedMult;
    if (bgOffset1 <= -800) bgOffset1 += 800;
    if (bgOffset2 <= -800) bgOffset2 += 800;
    if (bgOffset3 <= -800) bgOffset3 += 800;
    if (roadOffset <= -40) roadOffset += 40;

    for (const key in effectTimers) {
      if (effectTimers[key] > 0) effectTimers[key]--;
    }

    spawnEnemy();
    spawnPowerup();
    const playerLeft = PLAYER_X,
      playerRight = PLAYER_X + PLAYER_VISUAL_SIZE;
    const playerTop = GROUND_Y + player.y,
      playerBottom = GROUND_Y + player.y + PLAYER_VISUAL_SIZE;

    for (let i = enemies.length - 1; i >= 0; i--) {
      const e = enemies[i];
      e.x -= e.speed * speedMult;
      let bulletHit = false;
      for (let j = bullets.length - 1; j >= 0; j--) {
        const b = bullets[j];
        if (
          b.x <= e.x + e.w &&
          b.x + b.w >= e.x &&
          b.y <= e.y + e.h &&
          b.y + b.h >= e.y
        ) {
          createParticles(e.x + e.w / 2, e.y + e.h / 2, e.color, 15);
          enemies.splice(i, 1);
          bullets.splice(j, 1);
          enemiesKilled++;
          updateScoreHUD();
          playSoundEffect("hit");
          bulletHit = true;
          break;
        }
      }
      if (bulletHit) continue;

      if (
        e.x < playerRight &&
        e.x + e.w > playerLeft &&
        e.y < playerBottom &&
        e.y + e.h > playerTop
      ) {
        enemies.splice(i, 1);
        lives--;
        updateLivesHUD();
        playSoundEffect("hit");
        if (lives <= 0) {
          gameOver();
          return;
        }
        continue;
      }
      if (e.x + e.w < 0) enemies.splice(i, 1);
    }

    if (effectTimers.overdrive > 0) {
      for (let i = enemies.length - 1; i >= 0; i--) {
        createParticles(enemies[i].x, enemies[i].y, enemies[i].color, 5);
        enemies.splice(i, 1);
        enemiesKilled++;
      }
      updateScoreHUD();
    }

    for (let i = powerups.length - 1; i >= 0; i--) {
      const p = powerups[i];
      p.x -= 5 * speedMult;
      if (
        p.x < playerRight &&
        p.x + p.w > playerLeft &&
        p.y < playerBottom &&
        p.y + p.h > playerTop
      ) {
        playSoundEffect("powerup");
        createParticles(p.x, p.y, p.color, 10);
        if (p.color === "#ff0000") {
          effectTimers.overdrive = EFFECT_DURATION;
          safeSet(powerupDisplay, "textContent", "🔥 ОВЕРДРАЙВ!");
        } else if (p.color === "#00ff00") {
          effectTimers.slow = EFFECT_DURATION;
          safeSet(powerupDisplay, "textContent", "🐢 ЗАМЕДЛЕНИЕ!");
        } else if (p.color === "#ffff00") {
          enemies.forEach((e) => createParticles(e.x, e.y, "#ffff00", 10));
          enemiesKilled += enemies.length;
          enemies = [];
          updateScoreHUD();
          safeSet(powerupDisplay, "textContent", "⚡ МОЛНИЯ!");
        } else if (p.color === "#007bff") {
          effectTimers.bullets = EFFECT_DURATION;
          safeSet(powerupDisplay, "textContent", "🔵 ПУЛИ (ПРОБЕЛ)");
        } else if (p.color === "#ff1493") {
          if (lives < 9) lives++;
          updateLivesHUD();
          safeSet(powerupDisplay, "textContent", "💖 +1 ЖИЗНЬ");
        }
        powerups.splice(i, 1);
        continue;
      }
      if (p.x + p.w < 0) powerups.splice(i, 1);
    }

    for (let i = bullets.length - 1; i >= 0; i--) {
      bullets[i].x += 15 * GAME_SPEED;
      if (bullets[i].x > 800) bullets.splice(i, 1);
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 0.05;
      if (p.life <= 0) particles.splice(i, 1);
    }

    if (enemiesKilled >= enemiesToWin) {
      winGame();
      return;
    }

    if (effectTimers.overdrive > 0)
      safeSet(
        powerupDisplay,
        "textContent",
        `🔥 ОВЕРДРАЙВ (${Math.ceil(effectTimers.overdrive / 60)}с)`,
      );
    else if (effectTimers.slow > 0)
      safeSet(
        powerupDisplay,
        "textContent",
        `🐢 ЗАМЕДЛЕНИЕ (${Math.ceil(effectTimers.slow / 60)}с)`,
      );
    else if (effectTimers.bullets > 0)
      safeSet(
        powerupDisplay,
        "textContent",
        `🔵 ПУЛИ (${Math.ceil(effectTimers.bullets / 60)}с)`,
      );

    try {
      drawCity();
    } catch (err) {
      console.warn("drawCity error:", err);
    }
    cityAnimationId = requestAnimationFrame(updateCity);
  }

  function drawCity() {
    if (!cityCtx) return;
    const gradient = cityCtx.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(
      0,
      effectTimers.overdrive > 0 ? "#4a0000" : "#050a0f",
    );
    gradient.addColorStop(
      1,
      effectTimers.overdrive > 0 ? "#8a0000" : "#2b1055",
    );
    cityCtx.fillStyle = gradient;
    cityCtx.fillRect(0, 0, 800, 400);

    cityCtx.fillStyle = "#fff";
    for (let i = 0; i < 30; i++) {
      const starX = (((i * 137 + bgOffset1) % 800) + 800) % 800;
      const starY = (i * 97) % 200;
      cityCtx.fillRect(starX, starY, 2, 2);
    }
    cityCtx.fillStyle = effectTimers.overdrive > 0 ? "#ff0044" : "#ffffaa";
    cityCtx.shadowBlur = 20;
    cityCtx.shadowColor = effectTimers.overdrive > 0 ? "#ff0044" : "#ffffaa";
    cityCtx.beginPath();
    cityCtx.arc(600 + bgOffset2, 80, 40, 0, Math.PI * 2);
    cityCtx.fill();
    cityCtx.shadowBlur = 0;

    for (let i = 0; i < 10; i++) {
      const bX = (((i * 150 + bgOffset3) % 800) + 800) % 800;
      const bHeight = 100 + (i % 3) * 50;
      cityCtx.fillStyle = "#0a121c";
      cityCtx.fillRect(bX, 320 - bHeight, 100, bHeight);
      cityCtx.fillStyle = "#00f3ff";
      for (let w = 10; w < 90; w += 20) {
        for (let h = 10; h < bHeight - 10; h += 20) {
          if ((i + w + h) % 3 !== 0)
            cityCtx.fillRect(bX + w, 320 - bHeight + h, 8, 8);
        }
      }
    }

    cityCtx.fillStyle = "#111";
    cityCtx.fillRect(0, 320, 800, 80);
    cityCtx.fillStyle = "#fff";
    for (let i = 0; i < 20; i++) {
      const roadX = (((i * 40 + roadOffset) % 800) + 800) % 800;
      cityCtx.fillRect(roadX, 360, 20, 4);
    }

    powerups.forEach((p) => {
      cityCtx.fillStyle = p.color;
      cityCtx.shadowBlur = 10;
      cityCtx.shadowColor = p.color;
      if (p.color === "#ff1493") {
        cityCtx.font = "20px Arial";
        cityCtx.textAlign = "left";
        cityCtx.fillText("💖", p.x - 2, p.y + 20);
      } else {
        cityCtx.fillRect(p.x, p.y, p.w, p.h);
        cityCtx.fillStyle = "#fff";
        cityCtx.fillRect(p.x + 3, p.y - 5, 9, 5);
      }
      cityCtx.shadowBlur = 0;
    });

    enemies.forEach((e) => {
      cityCtx.shadowBlur = 15;
      cityCtx.shadowColor = e.color;
      cityCtx.fillStyle = e.color;
      cityCtx.fillRect(e.x, e.y, e.w, e.h);
      cityCtx.fillStyle = "#fff";
      cityCtx.fillRect(e.x + 8, e.y + 8, 10, 10);
      cityCtx.fillRect(e.x + e.w - 18, e.y + 8, 10, 10);
      cityCtx.fillStyle = "#000";
      cityCtx.fillRect(e.x + 11, e.y + 11, 4, 4);
      cityCtx.fillRect(e.x + e.w - 15, e.y + 11, 4, 4);
      cityCtx.fillRect(e.x + 10, e.y + e.h - 15, e.w - 20, 5);
      cityCtx.shadowBlur = 0;
    });

    bullets.forEach((b) => {
      cityCtx.fillStyle = "#00f3ff";
      cityCtx.shadowBlur = 15;
      cityCtx.shadowColor = "#00f3ff";
      cityCtx.fillRect(b.x, b.y, b.w, b.h);
      cityCtx.shadowBlur = 0;
    });
    particles.forEach((p) => {
      cityCtx.fillStyle = p.color;
      cityCtx.globalAlpha = p.life;
      cityCtx.fillRect(p.x, p.y, 4, 4);
      cityCtx.globalAlpha = 1.0;
    });

    drawSlava(PLAYER_X, GROUND_Y + player.y - 10);
  }

  function drawSlava(x, y) {
    cityCtx.save();
    cityCtx.translate(x, y);
    cityCtx.scale(PLAYER_SPRITE_SCALE, PLAYER_SPRITE_SCALE);
    const sprite = [
      "0000000000000000",
      "0000033333000000",
      "0000333333300000",
      "0000333333300000",
      "0000322222300000",
      "0000322222300000",
      "0000321112300000",
      "0000322222300000",
      "0000022222000000",
      "0000444444400000",
      "0000444444400000",
      "0000444444400000",
      "0000044444000000",
      "0000001100000000",
      "0000001100000000",
      "0000111111000000",
    ];
    const colors = { 1: "#000000", 2: "#e0ac69", 3: "#333333", 4: "#000000" };
    for (let row = 0; row < sprite.length; row++) {
      for (let col = 0; col < sprite[row].length; col++) {
        const pixel = sprite[row][col];
        if (pixel !== "0") {
          cityCtx.fillStyle = colors[pixel];
          cityCtx.fillRect(col, row, 1, 1);
        }
      }
    }
    cityCtx.fillStyle = "#39ff14";
    cityCtx.fillRect(0, 16, 2, 2);
    cityCtx.fillRect(14, 16, 2, 2);
    cityCtx.fillStyle = "#555";
    cityCtx.fillRect(2, 15, 12, 1);
    cityCtx.restore();
  }

  function startCityGame(infinite = false) {
    if (!cityCanvas || !cityCtx) return;
    isInfiniteMode = infinite;
    enemiesToWin = infinite ? 1000 : 100;
    if (citySection) citySection.style.display = "flex";
    if (finalSection) finalSection.style.display = "none";
    isCityRunning = true;
    player = { y: 0, vy: 0, isJumping: false };
    lives = 9;
    enemiesKilled = 0;
    enemies = [];
    powerups = [];
    bullets = [];
    particles = [];
    effectTimers = { overdrive: 0, slow: 0, bullets: 0 };
    bgOffset1 = bgOffset2 = bgOffset3 = roadOffset = 0;
    updateLivesHUD();
    updateScoreHUD();
    safeSet(powerupDisplay, "textContent", "");
    if (jumpHint) jumpHint.classList.remove("hidden");
    if (cityAnimationId) cancelAnimationFrame(cityAnimationId);
    cityAnimationId = requestAnimationFrame(updateCity);
  }

  function gameOver() {
    isCityRunning = false;
    if (cityAnimationId) cancelAnimationFrame(cityAnimationId);
    playSoundEffect("hit");
    showCustomAlert(
      "GAME OVER",
      "Слава упал с самоката! Попробуй еще раз.",
      () => {
        startCityGame(isInfiniteMode);
      },
    );
  }

  // ============================================
  // 5. ФИНАЛЬНАЯ СЦЕНА С ДРУЗЬЯМИ (АНИМАЦИЯ С ШАРИКАМИ И САЛЮТОМ)
  // ============================================
  const friendsCanvas = $("friendsCanvas");
  const friendsCtx = friendsCanvas ? friendsCanvas.getContext("2d") : null;
  let friendsAnimationId = null;
  let partyTimer = 0;
  let balloons = [];
  let fireworks = [];

  const bodyColors = [
    "#ff0044",
    "#00f3ff",
    "#39ff14",
    "#ff8800",
    "#ff00ff",
    "#007bff",
  ];

  // ВНИМАНИЕ: Координаты X изменены, чтобы Слава (в центре) НИКОГО не перекрывал!
  const friendsData = [
    { name: "ирен", img: "img/ирен.png", x: 70, y: 310, dir: 1 }, // Дальше влево
    { name: "кет", img: "img/кет.png", x: 190, y: 330, dir: 1 }, // Левее
    { name: "люби", img: "img/люби.png", x: 310, y: 320, dir: 1 }, // Левее
    {
      name: "слава",
      img: "img/слава.png",
      x: 400,
      y: 260,
      dir: 1,
      isCenter: true,
    }, // По центру
    { name: "макс", img: "img/макс.png", x: 490, y: 320, dir: -1 }, // Правее
    { name: "маша", img: "img/маша.png", x: 610, y: 330, dir: -1 }, // Правее
    { name: "настюха", img: "img/настюха.png", x: 730, y: 310, dir: -1 }, // Дальше вправо
  ];

  const loadedImages = {};
  let imagesLoadedCount = 0;

  function initParty() {
    balloons = [];
    for (let i = 0; i < 12; i++) {
      balloons.push({
        x: Math.random() * 800,
        y: 400 + Math.random() * 200,
        speed: 0.5 + Math.random() * 1.5,
        color: bodyColors[Math.floor(Math.random() * bodyColors.length)],
        size: 15 + Math.random() * 10,
        sway: Math.random() * Math.PI * 2,
      });
    }
  }

  function spawnFirework() {
    const x = 100 + Math.random() * 600;
    const y = 50 + Math.random() * 150;
    const color = bodyColors[Math.floor(Math.random() * bodyColors.length)];
    for (let i = 0; i < 30; i++) {
      fireworks.push({
        x: x,
        y: y,
        vx: (Math.random() - 0.5) * 8,
        vy: (Math.random() - 0.5) * 8,
        life: 1.0,
        color: color,
      });
    }
  }

  function loadFriendImages() {
    imagesLoadedCount = 0;
    friendsData.forEach((data) => {
      if (loadedImages[data.name]) {
        imagesLoadedCount++;
        if (
          imagesLoadedCount === friendsData.length &&
          friendsAnimationId === null
        )
          animateFriends();
        return;
      }
      const img = new Image();
      img.src = data.img;
      img.onload = () => {
        loadedImages[data.name] = img;
        imagesLoadedCount++;
        if (
          imagesLoadedCount === friendsData.length &&
          friendsAnimationId === null
        )
          animateFriends();
      };
      img.onerror = () => {
        loadedImages[data.name] = null;
        imagesLoadedCount++;
        if (
          imagesLoadedCount === friendsData.length &&
          friendsAnimationId === null
        )
          animateFriends();
      };
    });
  }

  function drawPixelBody(ctx, x, y, color, dir, isCenter) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir * 4.5, 4.5); // Увеличенный масштаб

    ctx.fillStyle = color;
    ctx.fillRect(-10, -20, 20, 30);
    ctx.fillStyle = "#222";
    ctx.fillRect(-8, 10, 6, 15);
    ctx.fillRect(2, 10, 6, 15);
    ctx.fillStyle = color;
    if (isCenter) {
      ctx.fillRect(-15, -10, 8, 6);
      ctx.fillRect(7, -10, 8, 6);
    } else {
      ctx.fillRect(-15, -10, 5, 15);
      ctx.fillRect(10, -10, 5, 15);
    }

    ctx.restore();
  }

  function animateFriends() {
    if (!friendsCtx) return;

    // 1. Фон
    friendsCtx.fillStyle = "#050a0f";
    friendsCtx.fillRect(0, 0, friendsCanvas.width, friendsCanvas.height);

    // 2. Неоновая сетка
    friendsCtx.strokeStyle = "rgba(0, 243, 255, 0.1)";
    friendsCtx.lineWidth = 1;
    for (let i = 0; i < friendsCanvas.width; i += 40) {
      friendsCtx.beginPath();
      friendsCtx.moveTo(i, 0);
      friendsCtx.lineTo(i, friendsCanvas.height);
      friendsCtx.stroke();
    }
    for (let j = 0; j < friendsCanvas.height; j += 40) {
      friendsCtx.beginPath();
      friendsCtx.moveTo(0, j);
      friendsCtx.lineTo(friendsCanvas.width, j);
      friendsCtx.stroke();
    }

    partyTimer += 0.05;

    // 3. Салют
    if (Math.random() < 0.05) spawnFirework();
    for (let i = fireworks.length - 1; i >= 0; i--) {
      const f = fireworks[i];
      f.x += f.vx;
      f.y += f.vy;
      f.vy += 0.1;
      f.life -= 0.02;
      if (f.life <= 0) fireworks.splice(i, 1);
      else {
        friendsCtx.fillStyle = f.color;
        friendsCtx.globalAlpha = f.life;
        friendsCtx.fillRect(f.x, f.y, 4, 4);
        friendsCtx.globalAlpha = 1.0;
      }
    }

    // 4. Шарики
    balloons.forEach((b) => {
      b.y -= b.speed;
      b.sway += 0.02;
      const currentX = b.x + Math.sin(b.sway) * 15;
      if (b.y < -50) {
        b.y = 450;
        b.x = Math.random() * 800;
      }

      friendsCtx.fillStyle = b.color;
      friendsCtx.beginPath();
      friendsCtx.ellipse(
        currentX,
        b.y,
        b.size,
        b.size * 1.2,
        0,
        0,
        Math.PI * 2,
      );
      friendsCtx.fill();
      friendsCtx.fillStyle = "rgba(255,255,255,0.4)";
      friendsCtx.beginPath();
      friendsCtx.ellipse(
        currentX - b.size / 3,
        b.y - b.size / 3,
        b.size / 4,
        b.size / 3,
        0,
        0,
        Math.PI * 2,
      );
      friendsCtx.fill();
      friendsCtx.beginPath();
      friendsCtx.moveTo(currentX, b.y + b.size * 1.2);
      friendsCtx.quadraticCurveTo(
        currentX - 10,
        b.y + b.size * 2,
        currentX,
        b.y + b.size * 3,
      );
      friendsCtx.strokeStyle = "rgba(255,255,255,0.3)";
      friendsCtx.lineWidth = 1;
      friendsCtx.stroke();
    });

    // 5. Друзья (рисуются ДО Славы, чтобы он был на переднем плане)
    const bounce = Math.sin(partyTimer) * 5;

    friendsData.forEach((data, idx) => {
      if (!data.isCenter) {
        const bColor = bodyColors[idx % bodyColors.length];
        drawPixelBody(friendsCtx, data.x, data.y, bColor, data.dir, false);
        const img = loadedImages[data.name];

        if (img) {
          friendsCtx.save();
          friendsCtx.beginPath();
          friendsCtx.arc(data.x, data.y - 95, 55, 0, Math.PI * 2);
          friendsCtx.clip();
          friendsCtx.drawImage(img, data.x - 60, data.y - 155, 120, 120);
          friendsCtx.restore();
          friendsCtx.beginPath();
          friendsCtx.arc(data.x, data.y - 95, 55, 0, Math.PI * 2);
          friendsCtx.strokeStyle = "#fff";
          friendsCtx.lineWidth = 4;
          friendsCtx.stroke();
        } else {
          friendsCtx.fillStyle = "#333";
          friendsCtx.beginPath();
          friendsCtx.arc(data.x, data.y - 95, 55, 0, Math.PI * 2);
          friendsCtx.fill();
        }
      }
    });

    // 6. Слава (В центре, никого не перекрывает благодаря новым координатам)
    const slavaData = friendsData.find((d) => d.isCenter);
    if (slavaData) {
      const sX = slavaData.x,
        sY = slavaData.y + bounce;

      drawPixelBody(friendsCtx, sX, sY, "#39ff14", 1, true);
      const img = loadedImages["слава"];

      if (img) {
        friendsCtx.save();
        friendsCtx.beginPath();
        friendsCtx.arc(sX, sY - 95, 60, 0, Math.PI * 2);
        friendsCtx.clip();
        friendsCtx.drawImage(img, sX - 70, sY - 165, 140, 140);
        friendsCtx.restore();
        friendsCtx.beginPath();
        friendsCtx.arc(sX, sY - 95, 60, 0, Math.PI * 2);
        friendsCtx.strokeStyle = "#39ff14";
        friendsCtx.lineWidth = 5;
        friendsCtx.stroke();
      }

      friendsCtx.fillStyle = "#ff1493";
      friendsCtx.fillRect(sX - 35, sY - 25, 70, 25);
      friendsCtx.fillStyle = "#fff";
      friendsCtx.fillRect(sX - 35, sY - 32, 70, 7);
      friendsCtx.fillStyle = "#00f3ff";
      friendsCtx.fillRect(sX - 3, sY - 55, 6, 23);

      friendsCtx.fillStyle = "#ffff00";
      friendsCtx.beginPath();
      friendsCtx.arc(
        sX,
        sY - 60 + Math.sin(partyTimer * 4) * 3,
        7,
        0,
        Math.PI * 2,
      );
      friendsCtx.fill();
      friendsCtx.shadowBlur = 20;
      friendsCtx.shadowColor = "#ffff00";
      friendsCtx.fill();
      friendsCtx.shadowBlur = 0;
    }

    friendsAnimationId = requestAnimationFrame(animateFriends);
  }

  function showFinalSection() {
    if (citySection) citySection.style.display = "none";
    if (finalSection) finalSection.style.display = "flex";
    if (friendsAnimationId) {
      cancelAnimationFrame(friendsAnimationId);
      friendsAnimationId = null;
    }
    initParty();
    loadFriendImages();
  }

  function winGame() {
    isCityRunning = false;
    if (cityAnimationId) cancelAnimationFrame(cityAnimationId);
    playSoundEffect("powerup");
    if (isInfiniteMode) {
      showCustomAlert(
        "НЕВЕРОЯТНО!",
        "Ты прошёл 1000 врагов! Ты настоящий легенда СИБАМ!",
        () => {
          showFinalSection();
        },
      );
      return;
    }
    try {
      localStorage.setItem("sibam_secret_unlocked", "true");
    } catch (e) {}
    showCustomAlert(
      "ПОБЕДА!",
      "Слава доехал до дома! День рождения спасен! 🎂",
      () => {
        showFinalSection();
        showSecretButtonInFinal();
      },
    );
  }

  function showSecretButtonInFinal() {
    let unlocked = false;
    try {
      unlocked = localStorage.getItem("sibam_secret_unlocked") === "true";
    } catch (e) {}
    if (unlocked && secretModeBtnFinal) {
      secretModeBtnFinal.style.display = "block";
      secretModeBtnFinal.textContent = "🔓 СЕКРЕТНЫЙ РЕЖИМ (DEV)";
    }
  }

  stopRideBtn?.addEventListener("click", () => {
    showCustomAlert(
      "ОШИБКА 404",
      "Этот трип не остановить! Слава уже в пути! 🛹💨",
      null,
    );
  });
  devSkipCityBtn?.addEventListener("click", () => {
    askDevPassword(() => {
      isCityRunning = false;
      if (cityAnimationId) cancelAnimationFrame(cityAnimationId);
      showFinalSection();
    });
  });

  startCityBtn?.addEventListener("click", () => {
    playSoundEffect("powerup");
    startCityGame(false);
  });
  secretModeBtnFinal?.addEventListener("click", () => {
    askDevPassword(() => {
      playSuccessSound();
      startCityGame(true);
    });
  });

  const checkSecretBtn = $("checkSecretBtn");
  const cancelSecretBtn = $("cancelSecretBtn");
  const secretCodeInput = $("secretCodeInput");
  const secretResult = $("secretResult");

  checkSecretBtn?.addEventListener("click", () => {
    const code = (secretCodeInput?.value || "").trim();
    if (code === DEV_PASSWORD) {
      playSuccessSound();
      if (secretResult) {
        secretResult.textContent = "✅ ДОСТУП РАЗРЕШЁН!";
        secretResult.style.color = "var(--neon-green)";
      }
      setTimeout(() => {
        if (secretCodeSection) secretCodeSection.style.display = "none";
        startCityGame(true);
      }, 800);
    } else {
      playErrorSound();
      if (secretResult) {
        secretResult.textContent = "❌ НЕВЕРНЫЙ ПАРОЛЬ";
        secretResult.style.color = "#ff0044";
      }
    }
  });

  cancelSecretBtn?.addEventListener("click", () => {
    if (secretCodeSection) secretCodeSection.style.display = "none";
    showFinalSection();
  });
  showSecretButtonInFinal();

  const devHintToggle = $("devHintToggle"),
    devHintText = $("devHintText");
  if (devHintToggle && devHintText) {
    devHintToggle.addEventListener("click", (e) => {
      e.preventDefault();
      playClickSound();
      const isHidden = devHintText.style.display === "none";
      devHintText.style.display = isHidden ? "block" : "none";
      devHintToggle.textContent = isHidden
        ? "[СКРЫТЬ ПАРОЛЬ]"
        : "[ЗАПРОСИТЬ ПАРОЛЬ РАЗРАБОТЧИКА]";
    });
  }

  const congratsForm = $("congratsForm"),
    formResult = $("formResult");
  if (congratsForm && formResult) {
    congratsForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(congratsForm);
      formResult.textContent = "ОТПРАВКА...";
      formResult.className = "form-result";
      fetch("api/send.php", { method: "POST", body: formData })
        .then((res) => res.json())
        .then((data) => {
          if (data.success === 1) {
            formResult.textContent = "✅ ПОЗДРАВЛЕНИЕ ОТПРАВЛЕНО!";
            formResult.className = "form-result success";
            congratsForm.reset();
          } else {
            formResult.textContent =
              "❌ ОШИБКА: " + (data.error || "Попробуйте позже");
            formResult.className = "form-result error";
          }
        })
        .catch(() => {
          formResult.textContent = "❌ ОШИБКА СЕТИ. Проверьте подключение.";
          formResult.className = "form-result error";
        });
    });
  }
});
