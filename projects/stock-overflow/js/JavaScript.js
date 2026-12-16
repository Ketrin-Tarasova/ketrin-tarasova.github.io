// ============================================
// ПЕЧАТАЮЩИЙСЯ КОД
// ============================================
const codeLines = [
  "// ============================================",
  "// 🎮 КИБЕР-ПРИКЛЮЧЕНИЕ // С ДНЁМ РОЖДЕНИЯ!",
  "// ============================================",
  "",
  "function findKeys() {",
  "  let keys = 0;",
  "  while (keys < 4) {",
  "    keys = searchRoom();",
  "  }",
  '  return "🎉 ПОБЕДА!";',
  "}",
  "",
  "// Торч котэ ждёт тебя 🐱🔥",
];

function typeCode() {
  const container = document.getElementById("typingCode");
  if (!container) return;
  container.innerHTML = "";
  let lineIndex = 0;
  let charIndex = 0;
  let currentLine = document.createElement("div");
  currentLine.className = "code-line";
  container.appendChild(currentLine);
  let cursor = document.createElement("span");
  cursor.className = "cursor";
  container.appendChild(cursor);

  function typeNextChar() {
    if (lineIndex >= codeLines.length) {
      cursor.style.display = "inline-block";
      return;
    }
    const line = codeLines[lineIndex];
    if (charIndex >= line.length) {
      lineIndex++;
      charIndex = 0;
      if (lineIndex < codeLines.length) {
        currentLine = document.createElement("div");
        currentLine.className = "code-line";
        container.insertBefore(currentLine, cursor);
        setTimeout(typeNextChar, 100);
      } else {
        cursor.style.display = "inline-block";
      }
      return;
    }
    const char = line[charIndex];
    if (char === "/" && line[charIndex + 1] === "/") {
      const commentSpan = document.createElement("span");
      commentSpan.className = "comment";
      commentSpan.textContent = line.substring(charIndex);
      currentLine.appendChild(commentSpan);
      charIndex = line.length;
      setTimeout(typeNextChar, 30);
      return;
    } else if (
      line
        .substring(charIndex)
        .match(/^(function|let|while|return|if|else|const|var)/)
    ) {
      const keywordMatch = line
        .substring(charIndex)
        .match(/^(function|let|while|return|if|else|const|var)/);
      if (keywordMatch) {
        const kw = document.createElement("span");
        kw.className = "keyword";
        kw.textContent = keywordMatch[0];
        currentLine.appendChild(kw);
        charIndex += keywordMatch[0].length;
        setTimeout(typeNextChar, 50);
        return;
      }
    } else if (line.substring(charIndex).match(/^"[^"]*"/)) {
      const stringMatch = line.substring(charIndex).match(/^"[^"]*"/);
      if (stringMatch) {
        const str = document.createElement("span");
        str.className = "string";
        str.textContent = stringMatch[0];
        currentLine.appendChild(str);
        charIndex += stringMatch[0].length;
        setTimeout(typeNextChar, 40);
        return;
      }
    }
    const textNode = document.createTextNode(char);
    currentLine.appendChild(textNode);
    charIndex++;
    const delay = char === " " || char === "\t" ? 20 : 40 + Math.random() * 30;
    setTimeout(typeNextChar, delay);
  }
  setTimeout(typeNextChar, 300);
}

// ============================================
// 0. ИМЯ ИГРОКА
// ============================================
var playerName = "";

document.getElementById("startGameBtn")?.addEventListener("click", function () {
  var input = document.getElementById("playerNameInput");
  playerName = input.value.trim() || "Ирен";
  document.getElementById("finalTitle").innerHTML =
    "🌟 С ДНЁМ РОЖДЕНИЯ, " + playerName + "! 🌟";
  document.getElementById("finalMessage").innerHTML =
    "От команды, которая умеет любить ❤️";
  showScene("computerScene");
});

document
  .getElementById("afterComputerBtn")
  ?.addEventListener("click", function () {
    showCharacterSpeech("💻 СИСТЕМА ЗАГРУЖЕНА! ПОРА ЗНАКОМИТЬСЯ С КОМАНДОЙ!");
    setTimeout(function () {
      showScene("intro");
    }, 1000);
  });

// ============================================
// 1. ПРИЗЫВ ПЕРСОНАЖЕЙ
// ============================================
function getTorch() {
  return `<div class="pixel-avatar"><pre style="color:#ff8844;">  /\\_/\\ \n ( ･ω･ )\n  > ^ < 🔥</pre>🐱 ТОРЧ КОТЭ</div>`;
}

function getPopkesh() {
  return `<div class="pixel-avatar"><pre style="color:#aaa;">  .---.\n ( ó ò ) 💻\n  |=|</pre>🦜 ПОПКЕШ</div>`;
}

var charZone = document.getElementById("characterZone");
var dialogLog = document.getElementById("dialogLog");

function addLog(msg) {
  if (!dialogLog) return;
  var d = document.createElement("div");
  d.innerHTML = "> " + msg;
  dialogLog.appendChild(d);
  while (dialogLog.children.length > 5) {
    dialogLog.removeChild(dialogLog.children[0]);
  }
}

document
  .getElementById("summonTorchBtn")
  ?.addEventListener("click", function () {
    if (charZone) {
      charZone.innerHTML = getTorch();
      addLog("🔥 Торч котэ зажёг хвост!");
    }
  });

document
  .getElementById("summonPopkeshBtn")
  ?.addEventListener("click", function () {
    if (charZone) {
      charZone.innerHTML = getPopkesh();
      addLog("🦜 Попкеш раскрыл крылья!");
    }
  });

document
  .getElementById("summonBothBtn")
  ?.addEventListener("click", function () {
    if (charZone) {
      charZone.innerHTML =
        '<div style="display:flex; flex-wrap:wrap; justify-content:center;">' +
        getTorch() +
        getPopkesh() +
        "</div>";
      addLog("⚠️ Команда в сборе!");
    }
  });

// ============================================
// 2. ДИАЛОГИ ПЕРСОНАЖЕЙ
// ============================================
var torchPhrases = [
  "🐱 ТОРЧ: ЭТОТ АКВАРИУМ ВЫГЛЯДИТ ВКУСНО!",
  "🐱 ТОРЧ: ДАЙ Я ТОЖЕ ПОКОРМЛЮ!",
  "🐱 ТОРЧ: РЫБКИ, ИДИТЕ СЮДА, Я ВАС НЕ СЪЕМ!",
  "🐱 ТОРЧ: ЭТО НЕ БАГ, ЭТО ФИЧА!",
  "🐱 ТОРЧ: МНЕ НУЖЕН КОФЕ, ЧТОБЫ РАБОТАТЬ!",
];
var popkeshPhrases = [
  "🦜 ПОПКЕШ: // Корми рыбок, получишь ключ.",
  "🦜 ПОПКЕШ: // 5 кормлений и ключ твой.",
  "🦜 ПОПКЕШ: // Серьёзно? Ты опять тыкаешь в аквариум?",
  "🦜 ПОПКЕШ: // Я бы написал код, но мне нужно смотреть на рыбок.",
  "🦜 ПОПКЕШ: // ...едкая шутка про программистов.",
];

function showCharacterSpeech(text) {
  var speech = document.getElementById("characterSpeech");
  var textEl = document.getElementById("speechText");
  if (speech && textEl) {
    textEl.textContent = text;
    speech.classList.remove("hidden");
    speech.style.animation = "none";
    setTimeout(function () {
      speech.style.animation =
        "speechPop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards";
    }, 10);
    setTimeout(function () {
      speech.classList.add("hidden");
    }, 4000);
  }
}

function getRandomPhrase(phrases) {
  return phrases[Math.floor(Math.random() * phrases.length)];
}

// ============================================
// 3. ДОСТИЖЕНИЯ
// ============================================
var achievements = {
  fishFriend: false,
  keyMaster: false,
  catTester: false,
  explorer: false,
};
var achievementCount = 0;

function unlockAchievement(id, name, description) {
  if (achievements[id]) return;
  achievements[id] = true;
  achievementCount++;
  var display = document.getElementById("achievementDisplay");
  if (display) display.textContent = achievementCount;
  var toast = document.createElement("div");
  toast.className = "achievement-toast";
  toast.innerHTML = "🏆 <strong>" + name + "</strong> — " + description;
  document.body.appendChild(toast);
  setTimeout(function () {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(-50%) translateY(-30px)";
    setTimeout(function () {
      if (toast.parentNode) toast.remove();
    }, 500);
  }, 4000);
  playSound("ding");
}

function checkAchievements() {
  if (feedCount >= 5 && !achievements.fishFriend) {
    unlockAchievement("fishFriend", "🐠 Рыбный друг", "Покорми рыбок 5 раз!");
  }
  if (keysFound === totalKeys && !achievements.keyMaster) {
    unlockAchievement("keyMaster", "🔑 Ключник", "Собери все 4 ключа!");
  }
  if (window._catClicked && !achievements.catTester) {
    unlockAchievement(
      "catTester",
      "🐱 Кот-тестировщик",
      "Нажми на Торча 5 раз!",
    );
  }
  if (window._explorerFound && !achievements.explorer) {
    unlockAchievement("explorer", "🧭 Исследователь", "Найди секретную зону!");
  }
}

// ============================================
// 4. ЗВУКИ
// ============================================
function playSound(type) {
  try {
    var context = new (window.AudioContext || window.webkitAudioContext)();
    var oscillator = context.createOscillator();
    var gainNode = context.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(context.destination);
    if (type === "splash") {
      oscillator.frequency.value = 300;
      oscillator.type = "sine";
      gainNode.gain.value = 0.1;
      oscillator.start();
      oscillator.stop(context.currentTime + 0.2);
    } else if (type === "ding") {
      oscillator.frequency.value = 800;
      oscillator.type = "sine";
      gainNode.gain.value = 0.15;
      oscillator.start();
      oscillator.stop(context.currentTime + 0.3);
      setTimeout(function () {
        try {
          var osc2 = context.createOscillator();
          var gain2 = context.createGain();
          osc2.connect(gain2);
          gain2.connect(context.destination);
          osc2.frequency.value = 1200;
          osc2.type = "sine";
          gain2.gain.value = 0.1;
          osc2.start();
          osc2.stop(context.currentTime + 0.3);
        } catch (e) {}
      }, 200);
    } else if (type === "portal") {
      oscillator.frequency.value = 200;
      oscillator.type = "sawtooth";
      gainNode.gain.value = 0.08;
      oscillator.start();
      oscillator.stop(context.currentTime + 0.5);
      setTimeout(function () {
        try {
          var osc2 = context.createOscillator();
          var gain2 = context.createGain();
          osc2.connect(gain2);
          gain2.connect(context.destination);
          osc2.frequency.value = 400;
          osc2.type = "sawtooth";
          gain2.gain.value = 0.06;
          osc2.start();
          osc2.stop(context.currentTime + 0.5);
        } catch (e) {}
      }, 300);
    } else if (type === "explosion") {
      oscillator.frequency.value = 100;
      oscillator.type = "sawtooth";
      gainNode.gain.value = 0.2;
      oscillator.start();
      oscillator.stop(context.currentTime + 0.3);
      setTimeout(function () {
        try {
          var osc2 = context.createOscillator();
          var gain2 = context.createGain();
          osc2.connect(gain2);
          gain2.connect(context.destination);
          osc2.frequency.value = 200;
          osc2.type = "sawtooth";
          gain2.gain.value = 0.15;
          osc2.start();
          osc2.stop(context.currentTime + 0.2);
        } catch (e) {}
      }, 150);
    }
  } catch (e) {}
}

// ============================================
// 5. ВРЕМЯ СУТОК
// ============================================
var timeOfDay = "morning";
var timeColors = {
  morning: { sky: "#88ccff", light: "rgba(255,200,100,0.1)", name: "🌅 УТРО" },
  evening: { sky: "#ff8844", light: "rgba(255,150,50,0.2)", name: "🌇 ВЕЧЕР" },
  night: { sky: "#0a0a2a", light: "rgba(100,150,255,0.15)", name: "🌙 НОЧЬ" },
};

function changeTime(time) {
  timeOfDay = time;
  var display = document.getElementById("timeDisplay");
  if (display) display.textContent = timeColors[time].name;
}

// ============================================
// 6. ПЕРЕКЛЮЧЕНИЕ СЦЕН
// ============================================
var currentScene = "nameInput";
var bossHP = 100;
var bugsKilled = 0;
var bracketSequence = [];
var bracketTarget = ["{", "(", ")", "}"];
var isBossDefeated = false;
var keysFound = 0;
var totalKeys = 4;

function showScene(sceneId) {
  if (sceneId !== "nameInput") {
    var portal = document.createElement("div");
    portal.className = "portal-effect";
    document.body.appendChild(portal);
    playSound("portal");
    setTimeout(function () {
      if (portal.parentNode) portal.remove();
    }, 1000);
  }
  var sections = document.querySelectorAll(".comic-section");
  for (var i = 0; i < sections.length; i++) {
    sections[i].classList.add("hidden");
  }
  var target = document.getElementById(sceneId);
  if (target) target.classList.remove("hidden");
  currentScene = sceneId;
  updateProgressBar();
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (sceneId === "computerScene") {
    setTimeout(function () {
      typeCode();
    }, 500);
  }

  if (sceneId === "comicScene") {
    setTimeout(function () {
      goToComicPanel(0);
      startComicAutoPlay();
    }, 500);
  } else {
    stopComicAutoPlay();
  }

  if (sceneId === "final") {
    var torchMsg = document.getElementById("torchFinalMessage");
    var popkeshMsg = document.getElementById("popkeshFinalMessage");
    if (torchMsg) {
      var torchMessages = [
        "🔥 С ДНЁМ РОЖДЕНИЯ! ТЫ ЛУЧШАЯ!",
        "🐱 ТОРЧ: Я ТЕБЯ ЛЮБЛЮ! (ЭТО НЕ БАГ, ЭТО ФИЧА!)",
        "🔥 ТЫ КАК КОД — ИДЕАЛЬНА!",
        "🐱 ТОРЧ: ДАВАЙ ОТПРАЗДНУЕМ! Я УГОЩАЮ КОФЕ!",
      ];
      torchMsg.textContent =
        torchMessages[Math.floor(Math.random() * torchMessages.length)];
    }
    if (popkeshMsg) {
      var popkeshMessages = [
        "🦜 // С днём рождения! Ты — лучший код в моей жизни.",
        "🦜 ПОПКЕШ: // Ты сделала этот мир лучше. Серьёзно.",
        "🦜 // С тобой даже баги не страшны. С днём рождения!",
        "🦜 ПОПКЕШ: // Ты — моя любимая функция.",
      ];
      popkeshMsg.textContent =
        popkeshMessages[Math.floor(Math.random() * popkeshMessages.length)];
    }
  }
}

function updateProgressBar() {
  var scenes = [
    "nameInput",
    "computerScene",
    "intro",
    "comicScene",
    "room",
    "aquariumGame",
    "cyber1",
    "cyber2",
    "cyber3",
    "final",
  ];
  var current = 0;
  for (var i = 0; i < scenes.length; i++) {
    if (scenes[i] === currentScene) current = i;
  }
  var progress = (current / (scenes.length - 1)) * 100;
  var bar = document.getElementById("progressBar");
  if (bar) bar.style.width = progress + "%";
}

// ============================================
// 7. КОМНАТА
// ============================================
function initRoom() {
  var canvas = document.getElementById("roomCanvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  var P = 4;
  var timeIndex = 0;
  var times = ["morning", "evening", "night"];
  setInterval(function () {
    timeIndex = (timeIndex + 1) % 3;
    changeTime(times[timeIndex]);
  }, 30000);

  function drawRoom() {
    ctx.clearRect(0, 0, 640, 480);
    var skyColor = timeColors[timeOfDay].sky;
    var lightColor = timeColors[timeOfDay].light;
    for (var y = 0; y < 120; y++) {
      for (var x = 0; x < 160; x++) {
        if (y < 35)
          ctx.fillStyle = timeOfDay === "night" ? "#1a1a3a" : "#2c2f4a";
        else if (y < 40)
          ctx.fillStyle = timeOfDay === "night" ? "#2a2a4a" : "#3d4068";
        else if (y > 110) ctx.fillStyle = "#3e2e22";
        else ctx.fillStyle = "#5a4a3a";
        ctx.fillRect(x * P, y * P, P, P);
      }
    }
    for (var y = 12; y < 25; y++) {
      for (var x = 120; x < 150; x++) {
        ctx.fillStyle = skyColor;
        ctx.fillRect(x * P, y * P, P, P);
      }
    }
    for (var x = 120; x < 150; x++) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x * P, 12 * P, P, P);
      ctx.fillRect(x * P, 25 * P, P, P);
    }
    for (var y = 12; y < 25; y++) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(120 * P, y * P, P, P);
      ctx.fillRect(150 * P, y * P, P, P);
    }
    for (var y = 25; y < 45; y++) {
      for (var x = 115; x < 155; x++) {
        ctx.fillStyle = lightColor;
        ctx.fillRect(x * P, y * P, P, P);
      }
    }
    for (var y = 45; y < 85; y++) {
      for (var x = 85; x < 115; x++) {
        ctx.fillStyle = "#6d4c2a";
        ctx.fillRect(x * P, y * P, P, P);
      }
    }
    for (var y = 55; y < 85; y += 10) {
      for (var x = 85; x < 115; x++) {
        ctx.fillStyle = "#8d6b3a";
        ctx.fillRect(x * P, y * P, P, P);
      }
    }
    var bookColors = [
      "#e74c3c",
      "#3498db",
      "#f1c40f",
      "#2ecc71",
      "#9b59b6",
      "#e67e22",
    ];
    for (var row = 0; row < 3; row++) {
      for (var col = 0; col < 5; col++) {
        var bx = 87 + col * 5;
        var by = 47 + row * 10;
        var color = bookColors[(row + col) % bookColors.length];
        ctx.fillStyle = color;
        ctx.fillRect(bx * P, by * P, 3 * P, 8 * P);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect((bx + 1) * P, (by + 2) * P, P, 2 * P);
      }
    }
    for (var y = 65; y < 75; y++) {
      for (var x = 30; x < 70; x++) {
        ctx.fillStyle = "#b87c4a";
        ctx.fillRect(x * P, y * P, P, P);
      }
    }
    ctx.fillStyle = "#5a3a1a";
    ctx.fillRect(35 * P, 75 * P, P, 10 * P);
    ctx.fillRect(65 * P, 75 * P, P, 10 * P);
    for (var y = 67; y < 73; y++) {
      for (var x = 40; x < 58; x++) {
        ctx.fillStyle = "#ccccdd";
        ctx.fillRect(x * P, y * P, P, P);
      }
    }
    for (var y = 68; y < 72; y++) {
      for (var x = 43; x < 55; x++) {
        ctx.fillStyle = "#4afc78";
        ctx.fillRect(x * P, y * P, P, P);
      }
    }
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(46 * P, 69 * P, P, P);
    ctx.fillRect(50 * P, 70 * P, P, P);
    ctx.fillStyle = "#e8e8e8";
    ctx.fillRect(38 * P, 71 * P, 4 * P, 6 * P);
    ctx.fillStyle = "#cccccc";
    ctx.fillRect(42 * P, 72 * P, P, 4 * P);
    ctx.fillStyle = "#222222";
    for (var i = 0; i < 8; i++) {
      ctx.fillRect((38 + i * 0.5) * P, 72 * P, P, P);
    }
    ctx.fillStyle = "#ff3366";
    ctx.fillRect(38 * P, 73 * P, 4 * P, P);
    for (var y = 85; y < 92; y++) {
      for (var x = 12; x < 18; x++) {
        ctx.fillStyle = "#666666";
        ctx.fillRect(x * P, y * P, P, P);
      }
    }
    for (var y = 50; y < 85; y++) {
      for (var x = 13; x < 17; x++) {
        var glow = Math.sin(Date.now() / 300 + y * 0.5) * 0.3 + 0.7;
        var r = Math.floor(255 * glow);
        var g = Math.floor(100 * glow);
        ctx.fillStyle = "rgb(" + r + ", " + g + ", 0)";
        ctx.fillRect(x * P, y * P, P, P);
      }
    }
    var lavaY = 55 + Math.sin(Date.now() / 500) * 10;
    for (var y = lavaY; y < lavaY + 15; y++) {
      for (var x = 13; x < 17; x++) {
        ctx.fillStyle = "#ff4400";
        ctx.fillRect(x * P, y * P, P, P);
      }
    }
    for (var y = 15; y < 35; y++) {
      for (var x = 20; x < 38; x++) {
        ctx.fillStyle = timeOfDay === "night" ? "#0a2a4a" : "#1a5a8a";
        ctx.fillRect(x * P, y * P, P, P);
      }
    }
    for (var x = 20; x < 38; x++) {
      ctx.fillStyle = "#888888";
      ctx.fillRect(x * P, 15 * P, P, P);
      ctx.fillRect(x * P, 35 * P, P, P);
    }
    for (var y = 15; y < 35; y++) {
      ctx.fillStyle = "#888888";
      ctx.fillRect(20 * P, y * P, P, P);
      ctx.fillRect(38 * P, y * P, P, P);
    }
    var fishPos = [
      { x: 25, y: 20, color: "#ff6b35" },
      { x: 30, y: 25, color: "#e74c3c" },
      { x: 22, y: 30, color: "#3498db" },
    ];
    for (var f = 0; f < fishPos.length; f++) {
      var fish = fishPos[f];
      var fx = fish.x + Math.sin(Date.now() / 800 + fish.x) * 2;
      var fy = fish.y + Math.cos(Date.now() / 600 + fish.y) * 2;
      ctx.fillStyle = fish.color;
      ctx.fillRect(fx * P, fy * P, 4 * P, 2 * P);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect((fx + 1) * P, (fy + 0.5) * P, P, P);
    }
    for (var y = 80; y < 115; y++) {
      for (var x = 0; x < 15; x++) {
        ctx.fillStyle = "#dddddd";
        ctx.fillRect(x * P, y * P, P, P);
      }
    }
    ctx.fillStyle = "#aaaaaa";
    ctx.fillRect(3 * P, 85 * P, P, 2 * P);
    if (window._explorerFound) {
      ctx.fillStyle = "#ff3366";
      ctx.font = "8px monospace";
      ctx.fillText("ТЫ НАШЁЛ!", 8, 95);
    }
    for (var y = 90; y < 100; y++) {
      for (var x = 140; x < 155; x++) {
        ctx.fillStyle = "#222222";
        ctx.fillRect(x * P, y * P, P, P);
      }
    }
    for (var y = 93; y < 97; y++) {
      for (var x = 144; x < 151; x += 3) {
        ctx.fillStyle = "#ff3366";
        ctx.fillRect(x * P, y * P, P, P);
      }
    }
  }
  drawRoom();
  setInterval(drawRoom, 500);
  canvas.onclick = function (e) {
    var rect = canvas.getBoundingClientRect();
    var scaleX = canvas.width / rect.width;
    var scaleY = canvas.height / rect.height;
    var mx = ((e.clientX - rect.left) * scaleX) / 4;
    var my = ((e.clientY - rect.top) * scaleY) / 4;
    var x = Math.floor(mx);
    var y = Math.floor(my);
    var dialog = document.getElementById("roomDialog");
    if (!dialog) return;
    if (x >= 0 && x <= 15 && y >= 80 && y <= 115) {
      if (!window._explorerFound) {
        window._explorerFound = true;
        dialog.innerHTML = "> 🧊 Ты нашёл секретную зону! 🎉";
        showCharacterSpeech("🧊 Ты открыл секрет холодильника! 🎉");
        checkAchievements();
        playSound("ding");
      } else {
        dialog.innerHTML = "> 🧊 Холодильник уже открыт! Ты нашёл секрет!";
      }
      return;
    }
    if (x >= 20 && x <= 38 && y >= 15 && y <= 35) {
      if (window._aquariumKey) {
        dialog.innerHTML = "> 🐠 Ключ уже найден!";
      } else {
        dialog.innerHTML = "> 🐠 Иди в аквариум и покорми рыбок!";
        showCharacterSpeech(getRandomPhrase(torchPhrases));
        openAquariumGame();
      }
      return;
    }
    if (x >= 85 && x <= 115 && y >= 45 && y <= 85) {
      if (window._booksKey) {
        dialog.innerHTML = "> 📚 Ключ: _L0V3_";
      } else {
        dialog.innerHTML = "> 📚 Найди книгу с попугаем!";
        showCharacterSpeech(getRandomPhrase(popkeshPhrases));
        openMiniGame("books");
      }
      return;
    }
    if (x >= 12 && x <= 18 && y >= 50 && y <= 92) {
      if (window._lampKey) {
        dialog.innerHTML = "> 🔥 Ключ: _C0D3_";
      } else {
        dialog.innerHTML = "> 🔥 Заряди лампу!";
        openMiniGame("lamp");
      }
      return;
    }
    if (x >= 140 && x <= 155 && y >= 90 && y <= 100) {
      if (window._musicKey) {
        dialog.innerHTML = "> 🥁 Ключ: _MUS1C_";
      } else {
        dialog.innerHTML = "> 🥁 Повтори ритм: 1-2-3-2";
        openMiniGame("music");
      }
      return;
    }
    if (x >= 38 && x <= 42 && y >= 71 && y <= 77) {
      var popup = document.getElementById("mugPopup");
      if (popup) {
        popup.style.display = "flex";
        popup.style.animation = "none";
        setTimeout(function () {
          popup.style.animation = "popupFade 0.3s ease forwards";
        }, 10);
      }
      return;
    }
    if (x >= 40 && x <= 58 && y >= 67 && y <= 73) {
      if (keysFound === totalKeys) {
        dialog.innerHTML = "> 💻 КЛЮЧ: { K0D_L0V3_C0D3_MUS1C }";
      } else {
        dialog.innerHTML =
          "> 💻 Найдено ключей: " + keysFound + "/" + totalKeys;
      }
      return;
    }
    var randomMsgs = [
      '🤔 Код шепчет: "Почини меня..."',
      "🕯️ Тишина. Только сервер гудит.",
      '🔥 Торч котэ: "Это не баг, это фича!"',
      '🦜 Попкеш: "Я же говорил, не трогай продакшен!"',
    ];
    dialog.innerHTML =
      "> " + randomMsgs[Math.floor(Math.random() * randomMsgs.length)];
    if (Math.random() > 0.7) {
      showCharacterSpeech(getRandomPhrase(torchPhrases));
    }
  };
}

// ============================================
// 8. ЗАКРЫТИЕ ПОПАПА
// ============================================
function closeMugPopup() {
  var popup = document.getElementById("mugPopup");
  if (popup) popup.style.display = "none";
}
document
  .getElementById("closeMugPopup")
  ?.addEventListener("click", closeMugPopup);
document
  .getElementById("closeMugPopupBtn")
  ?.addEventListener("click", closeMugPopup);
document.getElementById("mugPopup")?.addEventListener("click", function (e) {
  if (e.target === this) closeMugPopup();
});

// ============================================
// 9. АКВАРИУМ
// ============================================
var aquariumInitialized = false;
var fishEmojis = ["🐠", "🐟", "🐡", "🐙", "🦑", "🐬", "🐳", "🪼"];
var fishContainer = document.getElementById("fish-container");
var bubblesContainer = document.getElementById("bubbles");
var lamp = document.getElementById("lamp");
var powerBtn = document.getElementById("powerBtn");
var fishCount = 0;
var feedCount = 0;
var isOn = true;
var fishList = [];
var feedTarget = 5;

function openAquariumGame() {
  showScene("aquariumGame");
  if (!aquariumInitialized) {
    initAquarium();
  }
  var dialog = document.getElementById("aquariumDialog");
  if (dialog) dialog.innerHTML = "🐠 Нажми кнопку, чтобы покормить рыбок!";
}

function initAquarium() {
  if (aquariumInitialized) return;
  aquariumInitialized = true;
  createBubbles();
  for (var i = 0; i < 5; i++) {
    setTimeout(function () {
      createFish();
      fishCount++;
      updateStats();
    }, i * 300);
  }
  setupAquariumControls();
}

function feedFish() {
  var dialog = document.getElementById("aquariumDialog");
  if (!isOn) {
    if (dialog) dialog.innerHTML = "⏻ Аквариум выключен! Включи питание.";
    return;
  }
  if (window._aquariumKey) {
    if (dialog) dialog.innerHTML = "🐠 Ключ уже найден!";
    return;
  }
  playSound("splash");
  var glass = document.getElementById("glass");
  if (glass) {
    var food = document.createElement("div");
    food.className = "food-particle";
    food.textContent = "🦐";
    food.style.left = Math.random() * 300 + 50 + "px";
    food.style.top = Math.random() * 200 + 50 + "px";
    glass.appendChild(food);
    setTimeout(function () {
      if (food.parentNode) food.remove();
    }, 1500);
  }
  fishList.forEach(function (fish, index) {
    setTimeout(function () {
      fish.style.transition = "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)";
      fish.style.transform = "scale(1.3) rotate(10deg)";
      fish.style.filter = "drop-shadow(0 0 30px rgba(255, 200, 100, 0.8))";
      setTimeout(function () {
        fish.style.transform = "scale(1) rotate(0deg)";
        fish.style.filter = "drop-shadow(0 0 20px rgba(0, 200, 255, 0.3))";
        fish.style.animation = "none";
        var duration = 8 + Math.random() * 18;
        fish.style.animation = "swimFed " + duration + "s linear infinite";
      }, 500);
    }, index * 100);
  });
  feedCount++;
  updateStats();
  if (dialog) dialog.innerHTML = "🍤 Кормление " + feedCount + "/" + feedTarget;
  if (feedCount >= feedTarget && !window._aquariumKey) {
    window._aquariumKey = true;
    keysFound++;
    updateKeyCounter();
    playSound("ding");
    var keyFound = document.getElementById("aquariumKeyFound");
    if (keyFound) keyFound.style.display = "block";
    var status = document.getElementById("aquariumKeyStatus");
    if (status) status.innerHTML = "🔑 КЛЮЧ: НАЙДЕН!";
    if (dialog) dialog.innerHTML = "🐠 ✅ КЛЮЧ НАЙДЕН: { K0D_";
    showCharacterSpeech("🐱 ТОРЧ: МЫ СДЕЛАЛИ ЭТО! РЫБКИ СЫТЫ! 🎉");
    checkAchievements();
  }
}

function createBubbles(count) {
  count = count || 30;
  if (!bubblesContainer) return;
  bubblesContainer.innerHTML = "";
  for (var i = 0; i < count; i++) {
    var bubble = document.createElement("div");
    bubble.className = "bubble";
    var size = 3 + Math.random() * 10;
    bubble.style.width = size + "px";
    bubble.style.height = size + "px";
    bubble.style.left = Math.random() * 100 + "%";
    bubble.style.animationDuration = 4 + Math.random() * 8 + "s";
    bubble.style.animationDelay = Math.random() * 10 + "s";
    bubblesContainer.appendChild(bubble);
  }
}

function createFish(x, y) {
  if (!fishContainer) return;
  var fish = document.createElement("div");
  fish.className = "fish appear";
  var emoji = fishEmojis[Math.floor(Math.random() * fishEmojis.length)];
  fish.textContent = emoji;
  var size = 1.2 + Math.random() * 2;
  fish.style.fontSize = size + "rem";
  if (x && y) {
    fish.style.left = x + "px";
    fish.style.top = y + "px";
  } else {
    fish.style.left = Math.random() * 80 + 10 + "%";
    fish.style.top = Math.random() * 70 + 10 + "%";
  }
  var duration = 8 + Math.random() * 18;
  fish.style.animationDuration = duration + "s";
  fish.style.animationDelay = Math.random() * 2 + "s";
  if (Math.random() > 0.5) {
    fish.style.animationDirection = "reverse";
  }
  fish.style.filter =
    "drop-shadow(0 0 25px hsla(" +
    Math.floor(Math.random() * 360) +
    ", 80%, 60%, 0.4))";
  fishContainer.appendChild(fish);
  fishList.push(fish);
  setTimeout(function () {
    fish.classList.remove("appear");
  }, 500);
  return fish;
}

function updateStats() {
  var fc = document.getElementById("fishCount");
  var fdc = document.getElementById("feedCount");
  if (fc) fc.textContent = fishCount;
  if (fdc) fdc.textContent = feedCount;
}

function setupAquariumControls() {
  if (powerBtn) {
    powerBtn.addEventListener("click", function () {
      isOn = !isOn;
      if (isOn) {
        lamp.classList.remove("off");
        powerBtn.classList.add("on");
        powerBtn.textContent = "⏻";
        var els = document.querySelectorAll(
          ".fish, .bubble, .glow, .glow-2, .bulb, .light-beam, .water",
        );
        for (var i = 0; i < els.length; i++) {
          els[i].style.animationPlayState = "running";
        }
      } else {
        lamp.classList.add("off");
        powerBtn.classList.remove("on");
        powerBtn.textContent = "⏻";
        var els2 = document.querySelectorAll(
          ".fish, .bubble, .glow, .glow-2, .bulb, .light-beam, .water",
        );
        for (var i = 0; i < els2.length; i++) {
          els2[i].style.animationPlayState = "paused";
        }
      }
    });
  }
  var feedBtn = document.getElementById("feedFishBtn");
  if (feedBtn) {
    feedBtn.addEventListener("click", function () {
      feedFish();
    });
  }
  var backBtn = document.getElementById("backToRoomBtn");
  if (backBtn) {
    backBtn.addEventListener("click", function () {
      showScene("room");
    });
  }
  var addBtn = document.getElementById("addFishBtn");
  if (addBtn) {
    addBtn.addEventListener("click", function () {
      if (!isOn) return;
      createFish();
      fishCount++;
      updateStats();
    });
  }
  var resetBtn = document.getElementById("resetBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      fishList.forEach(function (f) {
        f.remove();
      });
      fishList = [];
      fishCount = 0;
      feedCount = 0;
      updateStats();
      for (var i = 0; i < 5; i++) {
        setTimeout(function () {
          createFish();
          fishCount++;
          updateStats();
        }, i * 200);
      }
      createBubbles();
      var dialog = document.getElementById("aquariumDialog");
      if (dialog) dialog.innerHTML = "🔄 Аквариум сброшен!";
    });
  }
}

var hue = 0;
setInterval(function () {
  if (!isOn) return;
  hue = (hue + 1) % 360;
  var glow = document.querySelector(".glow");
  var bulb = document.querySelector(".bulb");
  if (glow) {
    glow.style.background =
      "radial-gradient(ellipse, hsla(" +
      hue +
      ", 80%, 60%, 0.2) 0%, hsla(" +
      hue +
      ", 80%, 50%, 0.05) 40%, transparent 70%)";
  }
  if (bulb) {
    bulb.style.boxShadow =
      "0 0 40px hsla(" +
      hue +
      ", 100%, 70%, 0.4), 0 0 80px hsla(" +
      hue +
      ", 100%, 70%, 0.2), 0 0 120px hsla(" +
      hue +
      ", 100%, 70%, 0.1)";
  }
}, 2000);

// ============================================
// 10. ВЗРЫВЫ
// ============================================
function createSmallExplosion(x, y) {
  var emojis = ["💥", "✨", "🔥", "⭐", "💫", "⚡"];
  var explosion = document.createElement("div");
  explosion.className = "small-explosion";
  explosion.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  explosion.style.left = x - 20 + "px";
  explosion.style.top = y - 20 + "px";
  var canvas = document.getElementById("cyberCanvas1");
  if (!canvas) canvas = document.getElementById("cyberCanvas2");
  if (canvas) {
    var rect = canvas.getBoundingClientRect();
    explosion.style.left = x - 20 + rect.left + "px";
    explosion.style.top = y - 20 + rect.top + "px";
  }
  document.body.appendChild(explosion);
  playSound("explosion");
  setTimeout(function () {
    if (explosion.parentNode) explosion.remove();
  }, 700);
}

// ============================================
// 11. МИНИ-ИГРЫ
// ============================================
var keyCounter = document.getElementById("keyCounter");
var startBtn = document.getElementById("startAdventureBtn");
var miniGameContainer = document.getElementById("miniGameContainer");
var miniGameContent = document.getElementById("miniGameContent");
var roomDialog = document.getElementById("roomDialog");

function updateKeyCounter() {
  if (keyCounter)
    keyCounter.textContent = "🔑 КЛЮЧИ: " + keysFound + "/" + totalKeys;
  if (keysFound === totalKeys) {
    if (startBtn) startBtn.style.display = "inline-block";
    if (roomDialog) roomDialog.innerHTML = "> 🎉 ВСЕ КЛЮЧИ НАЙДЕНЫ!";
    checkAchievements();
    showCharacterSpeech("🦜 ПОПКЕШ: // Отлично! Теперь можно открыть портал!");
  }
}

function openMiniGame(gameId) {
  if (!miniGameContainer || !miniGameContent) return;
  miniGameContainer.style.display = "block";
  miniGameContent.innerHTML = "";
  if (gameId === "books") {
    miniGameContent.innerHTML = `
            <h3 style="color:#88ccff;">📚 НАЙДИ КНИГУ С ПОПУГАЕМ</h3>
            <button class="retro-btn book-btn" data-book="1">📘 React</button>
            <button class="retro-btn book-btn" data-book="2">📕 CSS</button>
            <button class="retro-btn book-btn" data-book="3" style="border-color:#ff8844;">📗 Angular</button>
            <button class="retro-btn book-btn" data-book="4">📓 Vue</button>
            <div id="miniGameResult" style="color:#ffaa88; margin-top:8px;"></div>
        `;
    document.querySelectorAll(".book-btn").forEach(function (btn) {
      btn.onclick = function () {
        var result = document.getElementById("miniGameResult");
        if (this.dataset.book === "3") {
          result.innerHTML = "✅ Ключ: _L0V3_";
          if (!window._booksKey) {
            window._booksKey = true;
            keysFound++;
            updateKeyCounter();
            if (roomDialog) roomDialog.innerHTML = "> 📚 Ключ: _L0V3_";
            playSound("ding");
            showCharacterSpeech("🦜 ПОПКЕШ: // Хороший выбор!");
          }
        } else {
          result.innerHTML = "❌ Не та книга!";
        }
      };
    });
  }
  if (gameId === "lamp") {
    var charge = 0;
    miniGameContent.innerHTML = `
            <h3 style="color:#88ccff;">🔥 ЗАРЯДИ ЛАМПУ</h3>
            <button class="retro-btn" id="lampChargeBtn">💡 ЗАРЯДИТЬ</button>
            <span id="lampChargeCounter" style="color:#ffaa44; margin-left:12px;">ЗАРЯД: 0/5</span>
            <div id="miniGameResult" style="color:#ffaa88; margin-top:8px;"></div>
        `;
    document.getElementById("lampChargeBtn").onclick = function () {
      charge++;
      document.getElementById("lampChargeCounter").textContent =
        "ЗАРЯД: " + charge + "/5";
      if (charge >= 5) {
        document.getElementById("miniGameResult").innerHTML = "✅ Ключ: _C0D3_";
        if (!window._lampKey) {
          window._lampKey = true;
          keysFound++;
          updateKeyCounter();
          if (roomDialog) roomDialog.innerHTML = "> 🔥 Ключ: _C0D3_";
          playSound("ding");
          showCharacterSpeech("🐱 ТОРЧ: ОГОНЬ! МНЕ НРАВИТСЯ!");
        }
        this.disabled = true;
      }
    };
  }
  if (gameId === "music") {
    var drumSequence = [];
    var targetSequence = ["1", "2", "3", "2"];
    miniGameContent.innerHTML = `
            <h3 style="color:#88ccff;">🥁 ПОВТОРИ РИТМ</h3>
            <p style="color:#88ff99;">Нажми: БАМ-БАМ-БАГ-БАМ</p>
            <div style="display:flex; gap:10px; flex-wrap:wrap; margin:10px 0;">
                <button class="retro-btn drum-btn" data-drum="1">🥁 БАМ (1)</button>
                <button class="retro-btn drum-btn" data-drum="2">🥁 БАМ (2)</button>
                <button class="retro-btn drum-btn" data-drum="3">🥁 БАГ (3)</button>
                <button class="retro-btn drum-btn" data-drum="4">🥁 БАМ (4)</button>
            </div>
            <div id="miniGameResult" style="color:#ffaa88; margin-top:8px; font-size:16px;"></div>
            <div style="margin-top:8px; color:#888; font-size:12px;">
                💡 Правильная последовательность: <span style="color:#ff8844;">1 → 2 → 3 → 2</span>
            </div>
        `;
    document.querySelectorAll(".drum-btn").forEach(function (btn) {
      btn.onclick = function () {
        var resultDiv = document.getElementById("miniGameResult");
        drumSequence.push(this.dataset.drum);
        resultDiv.innerHTML = "🎵 РИТМ: " + drumSequence.join(" → ");
        resultDiv.style.color = "#88ff99";
        if (drumSequence.length === 4) {
          var isCorrect = true;
          for (var i = 0; i < 4; i++) {
            if (drumSequence[i] !== targetSequence[i]) {
              isCorrect = false;
              break;
            }
          }
          if (isCorrect) {
            resultDiv.innerHTML =
              "✅ 🎵 ПРАВИЛЬНЫЙ РИТМ! ПОСЛЕДНЯЯ ЧАСТЬ: _MUS1C_";
            resultDiv.style.color = "#88ff99";
            if (!window._musicKey) {
              window._musicKey = true;
              keysFound++;
              updateKeyCounter();
              if (roomDialog) roomDialog.innerHTML = "> 🥁 Ключ: _MUS1C_";
              playSound("ding");
              showCharacterSpeech("🐱 ТОРЧ: РИТМ КАК В МОЕЙ ГОЛОВЕ!");
            }
          } else {
            resultDiv.innerHTML =
              "❌ Не тот ритм! Нужно: 1 → 2 → 3 → 2 (БАМ-БАМ-БАГ-БАМ)";
            resultDiv.style.color = "#ff6680";
            drumSequence = [];
          }
        }
      };
    });
  }
}

// ============================================
// 12. ЗАПУСК
// ============================================
document.addEventListener("DOMContentLoaded", function () {
  initRoom();
  updateProgressBar();
  updateKeyCounter();
  var display = document.getElementById("achievementDisplay");
  if (display) display.textContent = "0";
});

startBtn.onclick = function () {
  if (roomDialog) roomDialog.innerHTML = "> 🌐 ПОРТАЛ ОТКРЫТ!";
  playSound("portal");
  showCharacterSpeech("🐱 ТОРЧ: В КИБЕР-МИР! ПОПКЕШ, НЕ ОТСТАВАЙ!");
  setTimeout(function () {
    showScene("cyber1");
    initCyber1();
  }, 1500);
};

// ============================================
// 13. УРОВЕНЬ 1
// ============================================
var bugPositions = [];
var monsterIcons = ["👾", "🧙", "🐉", "👹", "🤖", "💀", "🎮"];

function initCyber1() {
  var canvas = document.getElementById("cyberCanvas1");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  bugsKilled = 0;
  bugPositions = [];
  for (var i = 0; i < 5; i++) {
    bugPositions.push({
      x: 50 + Math.random() * 540,
      y: 50 + Math.random() * 220,
      size: 30 + Math.random() * 15,
      icon: monsterIcons[i % monsterIcons.length],
    });
  }
  var counter = document.getElementById("bugCounter");
  if (counter) counter.innerHTML = "МОНСТРЫ: 0/5";
  var status = document.getElementById("cyber1Status");
  if (status) status.innerHTML = "> Уничтожь 5 монстров!";
  var nextBtn = document.getElementById("cyber1NextBtn");
  if (nextBtn) nextBtn.style.display = "none";
  drawCyber1(ctx);
  canvas.onclick = function (e) {
    var rect = canvas.getBoundingClientRect();
    var scaleX = canvas.width / rect.width;
    var scaleY = canvas.height / rect.height;
    var mx = (e.clientX - rect.left) * scaleX;
    var my = (e.clientY - rect.top) * scaleY;
    var hit = false;
    for (var i = bugPositions.length - 1; i >= 0; i--) {
      var bug = bugPositions[i];
      var dist = Math.sqrt(
        (mx - bug.x) * (mx - bug.x) + (my - bug.y) * (my - bug.y),
      );
      if (dist < bug.size) {
        bugPositions.splice(i, 1);
        bugsKilled++;
        hit = true;
        createSmallExplosion(bug.x, bug.y);
        break;
      }
    }
    if (hit) {
      drawCyber1(ctx);
      if (counter) counter.innerHTML = "МОНСТРЫ: " + bugsKilled + "/5";
      if (status) status.innerHTML = "> Осталось: " + bugPositions.length;
      if (bugPositions.length === 0) {
        if (status) status.innerHTML = "> 🎉 ВСЕ МОНСТРЫ УНИЧТОЖЕНЫ!";
        if (nextBtn) nextBtn.style.display = "inline-block";
        playSound("ding");
        showCharacterSpeech("🐱 ТОРЧ: ЛЕГКО! ДАВАЙ ДАЛЬШЕ!");
      }
    }
  };
}

function drawCyber1(ctx) {
  var canvas = document.getElementById("cyberCanvas1");
  if (!canvas) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (var y = 0; y < 90; y++) {
    for (var x = 0; x < 160; x++) {
      var b = 50 + Math.sin(x * 0.1 + y * 0.05) * 20;
      ctx.fillStyle = "rgb(0, " + b + ", " + b / 2 + ")";
      ctx.fillRect(x * 4, y * 4, 4, 4);
    }
  }
  ctx.font = "40px Arial";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (var i = 0; i < bugPositions.length; i++) {
    var bug = bugPositions[i];
    ctx.fillStyle = "#ffffff";
    ctx.shadowColor = "#ff3366";
    ctx.shadowBlur = 20;
    ctx.fillText(bug.icon, bug.x, bug.y);
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "rgba(255, 51, 102, 0.3)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(bug.x, bug.y, bug.size + 5, 0, Math.PI * 2);
    ctx.stroke();
  }
}

document.getElementById("cyber1NextBtn").onclick = function () {
  showCharacterSpeech("🦜 ПОПКЕШ: // Уровень 2. Скобки. Держись.");
  showScene("cyber2");
  initCyber2();
};

// ============================================
// 14. УРОВЕНЬ 2
// ============================================
function initCyber2() {
  bracketSequence = [];
  var result = document.getElementById("bracketResult");
  if (result) result.textContent = "";
  var status = document.getElementById("cyber2Status");
  if (status) status.innerHTML = "> Собери: { ( ) }";
  var nextBtn = document.getElementById("cyber2NextBtn");
  if (nextBtn) nextBtn.style.display = "none";
  drawCyber2();
}

function drawCyber2() {
  var canvas = document.getElementById("cyberCanvas2");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (var y = 0; y < 90; y++) {
    for (var x = 0; x < 160; x++) {
      var g = 30 + Math.sin(x * 0.2 + y * 0.1) * 20;
      ctx.fillStyle = "rgb(" + g / 2 + ", " + g + ", " + g / 3 + ")";
      ctx.fillRect(x * 4, y * 4, 4, 4);
    }
  }
  ctx.font = "40px Arial";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (var i = 0; i < 4; i++) {
    ctx.fillStyle = "#aa44aa";
    ctx.fillText("🕷️", 80 + i * 150, 150 + Math.sin(i * 2) * 60);
  }
}

document.querySelectorAll(".bracket-btn").forEach(function (btn) {
  btn.onclick = function () {
    if (bracketSequence.length >= 4) return;
    bracketSequence.push(this.dataset.bracket);
    var result = document.getElementById("bracketResult");
    if (result) result.textContent = bracketSequence.join(" ");
    var status = document.getElementById("cyber2Status");
    if (status) status.innerHTML = "> Текущая: " + bracketSequence.join(" ");
  };
});

document.getElementById("bracketResetBtn").onclick = function () {
  bracketSequence = [];
  var result = document.getElementById("bracketResult");
  if (result) result.textContent = "";
  var status = document.getElementById("cyber2Status");
  if (status) status.innerHTML = "> Собери: { ( ) }";
};

document.getElementById("bracketSubmitBtn").onclick = function () {
  if (bracketSequence.length !== 4) {
    var status = document.getElementById("cyber2Status");
    if (status) status.innerHTML = "> ⚠️ Нужно 4 скобки!";
    return;
  }
  var isCorrect = true;
  for (var i = 0; i < bracketSequence.length; i++) {
    if (bracketSequence[i] !== bracketTarget[i]) isCorrect = false;
  }
  if (isCorrect) {
    var status = document.getElementById("cyber2Status");
    if (status) status.innerHTML = "> ✅ ПРАВИЛЬНО!";
    var nextBtn = document.getElementById("cyber2NextBtn");
    if (nextBtn) nextBtn.style.display = "inline-block";
    playSound("ding");
    showCharacterSpeech("🦜 ПОПКЕШ: // Синтаксис восстановлен. Идём дальше.");
    for (var i = 0; i < 5; i++) {
      setTimeout(function () {
        createSmallExplosion(
          100 + Math.random() * 440,
          50 + Math.random() * 260,
        );
      }, i * 150);
    }
  } else {
    var status = document.getElementById("cyber2Status");
    if (status) status.innerHTML = "> ❌ НЕПРАВИЛЬНО! Попробуй: { ( ) }";
    bracketSequence = [];
    var result = document.getElementById("bracketResult");
    if (result) result.textContent = "";
  }
};

document.getElementById("cyber2NextBtn").onclick = function () {
  showCharacterSpeech("🐱 ТОРЧ: БОСС! Я ЧУВСТВУЮ БОССА!");
  showScene("cyber3");
  initCyber3();
};

// ============================================
// 15. УРОВЕНЬ 3 — БОСС
// ============================================
function initCyber3() {
  bossHP = 100;
  isBossDefeated = false;
  var hpDisplay = document.getElementById("bossHPDisplay");
  if (hpDisplay) hpDisplay.innerHTML = "HP: 100";
  var status = document.getElementById("cyber3Status");
  if (status) status.innerHTML = "> Бей босса!";
  var nextBtn = document.getElementById("cyber3NextBtn");
  if (nextBtn) nextBtn.style.display = "none";
  drawBoss();
}

function drawBoss() {
  var canvas = document.getElementById("cyberCanvas3");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (var y = 0; y < 90; y++) {
    for (var x = 0; x < 160; x++) {
      var r = 20 + Math.sin(x * 0.05 + y * 0.03) * 15;
      ctx.fillStyle = "rgb(" + r + ", 0, " + r / 2 + ")";
      ctx.fillRect(x * 4, y * 4, 4, 4);
    }
  }
  ctx.font = "80px Arial";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = "#ff0044";
  ctx.shadowBlur = 30;
  ctx.fillStyle = "#ffffff";
  ctx.fillText("👾", 320, 160);
  ctx.shadowBlur = 0;
  ctx.fillStyle = "#222";
  ctx.fillRect(220, 250, 200, 25);
  ctx.fillRect(219, 249, 202, 27);
  ctx.strokeStyle = "#ff0044";
  ctx.lineWidth = 2;
  ctx.strokeRect(220, 250, 200, 25);
  var hpColor = bossHP > 60 ? "#44ff44" : bossHP > 30 ? "#ffcc00" : "#ff4444";
  ctx.fillStyle = hpColor;
  ctx.fillRect(221, 251, (bossHP / 100) * 198, 23);
  ctx.fillStyle = "#ffffff";
  ctx.font = "14px monospace";
  ctx.fillText("HP: " + bossHP + "%", 310, 268);
  ctx.fillStyle = "#ff6680";
  ctx.font = "20px monospace";
  ctx.fillText("👾 БАГ-КОРОЛЬ", 320, 130);
}

document.getElementById("cyberCanvas3").onclick = function (e) {
  if (isBossDefeated) return;
  var canvas = document.getElementById("cyberCanvas3");
  if (!canvas) return;
  var rect = canvas.getBoundingClientRect();
  var scaleX = canvas.width / rect.width;
  var scaleY = canvas.height / rect.height;
  var mx = (e.clientX - rect.left) * scaleX;
  var my = (e.clientY - rect.top) * scaleY;
  var cx = 320,
    cy = 160;
  var size = 50;
  var dist = Math.sqrt((mx - cx) * (mx - cx) + (my - cy) * (my - cy));
  if (dist < size) {
    bossHP -= 10;
    if (bossHP < 0) bossHP = 0;
    var hpDisplay = document.getElementById("bossHPDisplay");
    if (hpDisplay) hpDisplay.innerHTML = "HP: " + bossHP;
    drawBoss();
    createSmallExplosion(mx, my);
    if (bossHP === 0) {
      isBossDefeated = true;
      var status = document.getElementById("cyber3Status");
      if (status) status.innerHTML = "> 🎉 БАГ-КОРОЛЬ ПОВЕРЖЕН!";
      var nextBtn = document.getElementById("cyber3NextBtn");
      if (nextBtn) nextBtn.style.display = "inline-block";
      showCharacterSpeech("🐱 ТОРЧ: ПОБЕДА! МЫ СДЕЛАЛИ ЭТО! 🎉");
      setTimeout(function () {
        showCharacterSpeech(
          "🦜 ПОПКЕШ: // Молодец. Ты справился. Едкая шутка про баги.",
        );
      }, 3000);
      var explosionEmojis = [
        "💥",
        "✨",
        "🔥",
        "⭐",
        "🌈",
        "🎆",
        "🎇",
        "💫",
        "🎉",
        "🌟",
      ];
      for (var i = 0; i < 20; i++) {
        setTimeout(function () {
          var explosion = document.createElement("div");
          explosion.className = "explosion";
          var emoji =
            explosionEmojis[Math.floor(Math.random() * explosionEmojis.length)];
          explosion.textContent = emoji;
          explosion.style.left = Math.random() * 80 + 10 + "%";
          explosion.style.top = Math.random() * 80 + 10 + "%";
          explosion.style.fontSize = 2 + Math.random() * 4 + "rem";
          document.body.appendChild(explosion);
          playSound("explosion");
          setTimeout(function () {
            if (explosion.parentNode) explosion.remove();
          }, 1000);
        }, i * 120);
      }
      playSound("ding");
    }
  }
};

document.getElementById("cyber3NextBtn").onclick = function () {
  showCharacterSpeech("🦜 ПОПКЕШ: // Возвращаемся. Проект спасён.");
  showScene("final");
};

// ============================================
// 16. ФИНАЛ
// ============================================
document.getElementById("saveWishBtn")?.addEventListener("click", function () {
  var wish = document.getElementById("wishInput").value.trim();
  if (wish) {
    var display = document.getElementById("wishDisplay");
    if (display) {
      display.innerHTML = '💬 "' + wish + '" — ' + playerName;
      display.style.color = "#ff88aa";
    }
    playSound("ding");
    showCharacterSpeech("❤️ " + playerName + ", твоё желание сохранено!");
  } else {
    alert("Напиши что-нибудь приятное!");
  }
});

// ============================================
// 17. ЛОГИКА КОМИКСА
// ============================================
var currentComicPanel = 0;
var totalComicPanels = 4;
var comicAutoPlay = null;

function goToComicPanel(index) {
  var panels = document.querySelectorAll(".comic-panel");
  var dots = document.querySelectorAll(".comic-dots .dot");
  if (!panels.length || index >= panels.length) return;
  panels.forEach(function (p) {
    p.classList.remove("active");
  });
  dots.forEach(function (d) {
    d.classList.remove("active");
  });
  panels[index].classList.add("active");
  dots[index].classList.add("active");
  currentComicPanel = index;
}

document.getElementById("nextPanelBtn")?.addEventListener("click", function () {
  var next = currentComicPanel + 1;
  if (next >= totalComicPanels) next = 0;
  goToComicPanel(next);
});

document.getElementById("prevPanelBtn")?.addEventListener("click", function () {
  var prev = currentComicPanel - 1;
  if (prev < 0) prev = totalComicPanels - 1;
  goToComicPanel(prev);
});

document.querySelectorAll(".comic-dots .dot").forEach(function (dot, index) {
  dot.addEventListener("click", function () {
    goToComicPanel(index);
  });
});

document
  .getElementById("enterRoomFromComicBtn")
  ?.addEventListener("click", function () {
    showCharacterSpeech("🐱 ТОРЧ: В КОМНАТУ! НАЙДЁМ КЛЮЧИ!");
    setTimeout(function () {
      showScene("room");
    }, 1000);
  });

document.getElementById("goToComicBtn")?.addEventListener("click", function () {
  showCharacterSpeech("🎬 СМОТРИ КОМИКС!");
  setTimeout(function () {
    showScene("comicScene");
    setTimeout(function () {
      goToComicPanel(0);
    }, 300);
  }, 500);
});

function startComicAutoPlay() {
  if (comicAutoPlay) clearInterval(comicAutoPlay);
  comicAutoPlay = setInterval(function () {
    var next = currentComicPanel + 1;
    if (next >= totalComicPanels) next = 0;
    goToComicPanel(next);
  }, 8000);
}

function stopComicAutoPlay() {
  if (comicAutoPlay) {
    clearInterval(comicAutoPlay);
    comicAutoPlay = null;
  }
}

document
  .querySelector(".comic-container")
  ?.addEventListener("click", function () {
    stopComicAutoPlay();
  });

// ============================================
// 18. НАВИГАЦИЯ
// ============================================
document.getElementById("scrollUpBtn").onclick = function () {
  window.scrollBy({ top: -window.innerHeight * 0.8, behavior: "smooth" });
};
document.getElementById("scrollDownBtn").onclick = function () {
  window.scrollBy({ top: window.innerHeight * 0.8, behavior: "smooth" });
};
window.addEventListener("scroll", updateProgressBar);

console.log("🎮 Кибер-приключение загружено!");
console.log("🐠 Аквариум с кормлением!");
console.log(
  "🏆 Достижения: 🐠 Рыбный друг, 🔑 Ключник, 🐱 Кот-тестировщик, 🧭 Исследователь",
);
console.log("🌅 Смена времени суток каждые 30 секунд!");
console.log("💬 Персонажи говорят!");
console.log("🎵 Звуковые эффекты!");
console.log("☕ Кликни на кружку — откроется попап с картинкой!");
console.log("💥 Взрывы при уничтожении монстров, скобок и босса!");
console.log("🖥️ Компьютер с печатающимся кодом после ввода имени!");
console.log("🎬 Анимированный комикс с персонажами!");

// ============================================
// КНОПКА "В НАЧАЛО ИСТОРИИ" — в самом конце финала
// ============================================
document
  .getElementById("goToComicStartBtn")
  ?.addEventListener("click", function () {
    // Показываем речь персонажа
    showCharacterSpeech("🐱 ТОРЧ: СНОВА ЗДРАВСТВУЙ! ДАВАЙ НАЧНЁМ ЗАНОВО!");

    // Сбрасываем прогресс
    resetGameProgress();

    // Переходим к знакомству с персонажами
    setTimeout(function () {
      showScene("intro");
    }, 800);
  });

// Общая функция сброса прогресса
function resetGameProgress() {
  // Сбрасываем все глобальные переменные
  keysFound = 0;
  feedCount = 0;
  fishCount = 0;
  fishList = [];
  aquariumInitialized = false;
  currentComicPanel = 0;
  bossHP = 100;
  bugsKilled = 0;
  bracketSequence = [];
  isBossDefeated = false;
  window._aquariumKey = false;
  window._booksKey = false;
  window._lampKey = false;
  window._musicKey = false;
  window._explorerFound = false;
  window._catClicked = false;

  // Сбрасываем UI
  document.getElementById("keyCounter").textContent = "🔑 КЛЮЧИ: 0/4";
  document.getElementById("aquariumKeyStatus").innerHTML = "🔑 КЛЮЧ: НЕ НАЙДЕН";
  document.getElementById("aquariumKeyFound").style.display = "none";
  document.getElementById("startAdventureBtn").style.display = "none";
  document.getElementById("fishCount").textContent = "0";
  document.getElementById("feedCount").textContent = "0";
  document.getElementById("achievementDisplay").textContent = "0";
  document.getElementById("roomDialog").innerHTML =
    "> Найди 4 ключа в комнате!";
  document.getElementById("aquariumDialog").innerHTML =
    "🐠 Нажми кнопку, чтобы покормить рыбок!";
  document.getElementById("bugCounter").innerHTML = "МОНСТРЫ: 0/5";
  document.getElementById("cyber1Status").innerHTML = "> Уничтожь 5 монстров!";
  document.getElementById("cyber2Status").innerHTML = "> Собери: { ( ) }";
  document.getElementById("cyber3Status").innerHTML = "> Бей босса!";
  document.getElementById("bossHPDisplay").innerHTML = "HP: 100";
  document.getElementById("wishDisplay").innerHTML = "";
  document.getElementById("wishInput").value = "";
  document.getElementById("finalTitle").innerHTML = "🌟 С ДНЁМ РОЖДЕНИЯ! 🌟";
  document.getElementById("finalMessage").innerHTML =
    "От команды, которая умеет любить ❤️";

  // Убираем персонажей из комнаты
  document.getElementById("characterZone").innerHTML = `
        <div style="color:#ff6680; text-align:center; width:100%;">
            ⚡ [ПРИЗОВИ ПЕРСОНАЖЕЙ] ⚡
        </div>
    `;
  document.getElementById("dialogLog").innerHTML =
    "> Нажми на кнопку, чтобы призвать героев!";

  // Перезапускаем комнату (перерисовка Canvas)
  initRoom();
  updateProgressBar();
  updateKeyCounter();

  // Сбрасываем комикс на первую панель
  goToComicPanel(0);

  // Останавливаем автопрокрутку комикса
  stopComicAutoPlay();

  console.log("🔄 Прогресс сброшен!");
}
