/* =========================
   НОВОГОДНИЙ ТЕРМИНАЛ
========================= */

const terminal = document.getElementById("terminal-text");

const messages = [
  "> Инициализация новогодней системы...",
  "> Подключение к серверу друзей...",
  "> Проверка воспоминаний за год...",
  "> Найдено: бесконечное количество приколов",
  "> Подготовка подарка...",
  "> Система готова. С Новым годом! 🎄",
];

let messageIndex = 0;

function typeMessages() {
  if (messageIndex >= messages.length) return;

  terminal.textContent += messages[messageIndex] + "\n";
  messageIndex++;

  setTimeout(typeMessages, 650);
}

typeMessages();

/* =========================
   НАВИГАЦИЯ
========================= */

const screens = document.querySelectorAll(".screen");

function goToSection(id) {
  const section = document.getElementById(id);

  if (!section) return;

  screens.forEach((screen) => {
    screen.classList.toggle("active", screen.id === id);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.getElementById("start-btn").addEventListener("click", () => {
  goToSection("greeting");
});

document.querySelectorAll(".next-btn").forEach((button) => {
  button.addEventListener("click", () => {
    goToSection(button.dataset.target);
  });
});

/* =========================
   СНЕГОПАД
========================= */

const snowContainer = document.getElementById("snow-container");

const snowSymbols = ["❄", "❅", "❆", "·", "*"];

function createSnow() {
  for (let i = 0; i < 45; i++) {
    const snow = document.createElement("div");

    snow.className = "snowflake";
    snow.textContent =
      snowSymbols[Math.floor(Math.random() * snowSymbols.length)];

    snow.style.left = Math.random() * 100 + "%";
    snow.style.fontSize = 10 + Math.random() * 22 + "px";
    snow.style.animationDuration = 5 + Math.random() * 12 + "s";
    snow.style.animationDelay = Math.random() * 10 + "s";

    snowContainer.appendChild(snow);
  }
}

createSnow();

/* =========================
   МИНИ-ИГРА
========================= */

const gameBox = document.getElementById("game-box");
const scoreDisplay = document.getElementById("score");
const successBlock = document.getElementById("game-success");
const resetButton = document.getElementById("reset-game");

const totalGifts = 5;
let collectedGifts = 0;

function updateScore() {
  scoreDisplay.textContent = `${collectedGifts} / ${totalGifts}`;
}

function startGame() {
  collectedGifts = 0;
  updateScore();

  successBlock.classList.add("hidden");
  gameBox.innerHTML = '<div class="game-hint">Нажимай на подарки 🎁</div>';

  for (let i = 0; i < totalGifts; i++) {
    createGift();
  }
}

function createGift() {
  const gift = document.createElement("div");

  gift.className = "gift";
  gift.textContent = "🎁";

  // проценты — подарки не уезжают за рамку при любом размере окна
  gift.style.left = 6 + Math.random() * 78 + "%";
  gift.style.top = 6 + Math.random() * 78 + "%";

  gift.addEventListener("click", () => {
    if (gift.classList.contains("collected")) return;

    gift.classList.add("collected");

    setTimeout(() => gift.remove(), 220);

    collectedGifts++;
    updateScore();

    if (collectedGifts >= totalGifts) {
      finishGame();
    }
  });

  gameBox.appendChild(gift);
}

function finishGame() {
  successBlock.classList.remove("hidden");

  successBlock.scrollIntoView({
    behavior: "smooth",
    block: "nearest",
  });
}

resetButton.addEventListener("click", startGame);

startGame();

/* =========================
   КАРАОКЕ: ТЕКСТ И ТАЙМИНГИ
   (вступление 27 с, куплет 1 с 0:27)
========================= */

const lyrics = [
  // ВСТУПЛЕНИЕ
  { time: 0, text: "♪ ВСТУПЛЕНИЕ ♪" },

  // КУПЛЕТ 1
  { time: 27, text: "В час, когда зажигаются свечи" },
  { time: 32, text: "В каждом доме и каждом окне" },
  { time: 35, text: "Это пришёл праздничный вечер" },
  { time: 42, text: "Пусть на улице вьюга и ветер" },
  { time: 45, text: "Но даже они улыбаются мне" },
  { time: 48, text: "И звон часов в праздничный вечер" },

  // ПРИПЕВ 1
  {
    time: 56,
    text: "Новый, новый, новый, новый год — все мечты исполнит!",
    strong: true,
  },
  {
    time: 62,
    text: "Новый, новый, новый, новый год — мы на год запомним!",
    strong: true,
  },
  {
    time: 69,
    text: "Новый, новый, новый, новый год — не жалейте свечи!",
    strong: true,
  },
  {
    time: 76,
    text: "Новый, новый, новый, новый год — в новогодний вечер!",
    strong: true,
  },
  { time: 82, text: "Новый год! Новый год! Новый год!", strong: true },

  // КУПЛЕТ 2
  { time: 88, text: "Разукрашена золотом ёлка" },
  { time: 90, text: "В эту ночь город сказкою стал" },
  { time: 95, text: "Море огней в праздничном цвете" },
  { time: 100, text: "Запах мягких зелёных иголок" },
  { time: 105, text: "Долгих месяцев наша мечта" },
  { time: 109, text: "Пусть дарит мне вьюга свой ветер!" },

  // ПРИПЕВ 2
  {
    time: 115,
    text: "Новый, новый, новый, новый год — все мечты исполнит!",
    strong: true,
  },
  {
    time: 124,
    text: "Новый, новый, новый, новый год — мы на год запомним!",
    strong: true,
  },
  {
    time: 133,
    text: "Новый, новый, новый, новый год — не жалейте свечи!",
    strong: true,
  },
  {
    time: 136,
    text: "Новый, новый, новый, новый год — в новогодний вечер!",
    strong: true,
  },
  { time: 144, text: "Новый год! Новый год! Новый год!", strong: true },
  { time: 150, text: "Новый год! Новый год! Новый год!", strong: true },

  // // КУПЛЕТ 3
  // { time: 160, text: "Новогодняя зимняя сказка" },
  // { time: 165, text: "И двенадцать ударов часов" },
  // { time: 170, text: "Станет добрей белая вьюга" },
  // { time: 175, text: "Карнавальные яркие маски" },
  // { time: 180, text: "Шум весёлых хмельных голосов" },
  // { time: 185, text: "Пожелайте в двенадцать часов" },
  // { time: 190, text: "Счастья друг другу!", strong: true },

  // // ФИНАЛЬНЫЙ ПРИПЕВ
  // {
  //   time: 198,
  //   text: "Новый, новый, новый, новый год — все мечты исполнит!",
  //   strong: true,
  // },
  // {
  //   time: 204,
  //   text: "Новый, новый, новый, новый год — мы на год запомним!",
  //   strong: true,
  // },
  // {
  //   time: 210,
  //   text: "Новый, новый, новый, новый год — не жалейте свечи!",
  //   strong: true,
  // },
  // {
  //   time: 216,
  //   text: "Новый, новый, новый, новый год — в новогодний вечер!",
  //   strong: true,
  // },
  // { time: 222, text: "Новый год! Новый год! Новый год!", strong: true },
  // { time: 228, text: "Новый год! Новый год! Новый год!", strong: true },
  // { time: 234, text: "Новый год! Новый год! Новый год!", strong: true },
  // { time: 238, text: "Новый год!", strong: true },

  // АУТРО
  { time: 267, text: "♪♪♪" },
  { time: 272, text: "С НОВЫМ ГОДОМ, ДРУЗЬЯ!!! 🎄" },
  { time: 278, text: "KARAOKE COMPLETE" },
];

/* =========================
   КАРАОКЕ: ПЛЕЕР
========================= */

const audio = document.getElementById("song");
const audioStatus = document.getElementById("audio-status");
const audioHint = document.getElementById("audio-hint");

const lyricsPrev = document.getElementById("lyrics-previous");
const lyricsCur = document.getElementById("lyrics-current");
const lyricsNext = document.getElementById("lyrics-next");

const progressBar = document.getElementById("progress-bar");
const progressContainer = document.getElementById("progress-container");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");

const playBtn = document.getElementById("play-btn");
const pauseBtn = document.getElementById("pause-btn");
const restartSongBtn = document.getElementById("restart-song");

const DEMO_DURATION = 285; // последняя строка на 278-й секунде

let mode = "audio"; // "audio" | "demo"
let started = false;
let activeIndex = -999;

let demoTime = 0;
let demoPlaying = false;
let demoLastTs = 0;

function setStatus(text, state) {
  audioStatus.textContent = text;
  audioStatus.className = "status" + (state ? " " + state : "");
}

function getTime() {
  return mode === "demo" ? demoTime : audio.currentTime || 0;
}

function getDuration() {
  if (mode === "demo") return DEMO_DURATION;
  return isFinite(audio.duration) && audio.duration > 0
    ? audio.duration
    : DEMO_DURATION;
}

function formatTime(seconds) {
  const total = Math.max(0, Math.floor(seconds));
  const min = String(Math.floor(total / 60)).padStart(2, "0");
  const sec = String(total % 60).padStart(2, "0");
  return `${min}:${sec}`;
}

function findActiveIndex(time) {
  let idx = -1;

  for (let i = 0; i < lyrics.length; i++) {
    if (lyrics[i].time <= time + 0.05) {
      idx = i;
    } else {
      break;
    }
  }

  return idx;
}

function switchToDemo() {
  if (mode === "demo") return;

  mode = "demo";
  demoTime = 0;
  demoPlaying = false;
  demoLastTs = 0;
  activeIndex = -999;

  audioHint.textContent =
    "Трек ./music/steklovata-novyjj-god.mp3 не найден — включён демо-режим: текст идёт по таймингам. Положи mp3 в папку music рядом с index.html и обнови страницу, и слова пойдут под музыку.";
  audioHint.classList.remove("hidden");

  setStatus("DEMO // OFFLINE", "offline");
}

function render() {
  const duration = getDuration();

  durationEl.textContent = formatTime(duration);

  if (!started) {
    progressBar.style.width = "0%";
    currentTimeEl.textContent = formatTime(0);
    return;
  }

  const time = Math.min(getTime(), duration);

  progressBar.style.width = Math.min(100, (time / duration) * 100) + "%";
  currentTimeEl.textContent = formatTime(time);

  const idx = findActiveIndex(time);

  if (idx !== activeIndex) {
    activeIndex = idx;

    const current = lyrics[idx];
    const previous = idx > 0 ? lyrics[idx - 1] : null;
    const next = idx >= 0 && idx < lyrics.length - 1 ? lyrics[idx + 1] : null;

    lyricsPrev.textContent = previous ? previous.text : "";
    lyricsNext.textContent = next ? next.text : "";

    if (current) {
      lyricsCur.textContent = current.text;
      lyricsCur.classList.toggle("strong", Boolean(current.strong));
    } else {
      lyricsCur.textContent = "Нажми PLAY, чтобы начать...";
      lyricsCur.classList.remove("strong");
    }
  }
}

function loop(timestamp) {
  if (mode === "demo" && demoPlaying) {
    if (!demoLastTs) demoLastTs = timestamp;

    demoTime += (timestamp - demoLastTs) / 1000;
    demoLastTs = timestamp;

    if (demoTime >= DEMO_DURATION) {
      demoTime = DEMO_DURATION;
      demoPlaying = false;
      setStatus("COMPLETE", "online");
    }
  }

  render();
  requestAnimationFrame(loop);
}

function playSong() {
  started = true;

  if (mode === "audio") {
    const result = audio.play();

    if (result && typeof result.catch === "function") {
      result
        .then(() => setStatus("PLAYING", "playing"))
        .catch(() => {
          switchToDemo();
          demoPlaying = true;
          demoLastTs = 0;
          setStatus("DEMO // PLAYING", "playing");
        });
    } else {
      setStatus("PLAYING", "playing");
    }

    return;
  }

  if (demoTime >= DEMO_DURATION) demoTime = 0;

  demoPlaying = true;
  demoLastTs = 0;
  setStatus("DEMO // PLAYING", "playing");
}

function pauseSong() {
  if (mode === "audio" && !audio.paused) {
    audio.pause();
    setStatus("PAUSED", "paused");
    return;
  }

  if (mode === "demo" && demoPlaying) {
    demoPlaying = false;
    setStatus("DEMO // PAUSED", "paused");
    return;
  }

  setStatus(mode === "demo" ? "DEMO // PAUSED" : "PAUSED", "paused");
}

function restartSong() {
  started = true;

  if (mode === "audio") {
    audio.currentTime = 0;

    const result = audio.play();

    if (result && typeof result.catch === "function") {
      result
        .then(() => setStatus("PLAYING", "playing"))
        .catch(() => {
          switchToDemo();
          demoTime = 0;
          demoPlaying = true;
          demoLastTs = 0;
          setStatus("DEMO // PLAYING", "playing");
        });
    } else {
      setStatus("PLAYING", "playing");
    }

    return;
  }

  demoTime = 0;
  demoPlaying = true;
  demoLastTs = 0;
  activeIndex = -999;
  setStatus("DEMO // PLAYING", "playing");
}

function seekTo(ratio) {
  const clamped = Math.min(1, Math.max(0, ratio));
  const duration = getDuration();

  started = true;
  activeIndex = -999;

  if (mode === "audio") {
    audio.currentTime = clamped * duration;
    return;
  }

  demoTime = clamped * duration;
}

/* --- события плеера --- */

playBtn.addEventListener("click", playSong);
pauseBtn.addEventListener("click", pauseSong);
restartSongBtn.addEventListener("click", restartSong);

progressContainer.addEventListener("click", (event) => {
  const rect = progressContainer.getBoundingClientRect();
  seekTo((event.clientX - rect.left) / rect.width);
});

document.addEventListener("keydown", (event) => {
  if (event.code !== "Space") return;
  if (!document.getElementById("karaoke").classList.contains("active")) return;
  if (event.target.tagName === "BUTTON") return;

  event.preventDefault();

  const isPlaying =
    mode === "demo" ? demoPlaying : !audio.paused && !audio.ended;

  if (isPlaying) {
    pauseSong();
  } else {
    playSong();
  }
});

audio.addEventListener("loadedmetadata", () => {
  if (mode === "audio" && !started) setStatus("READY", "online");
});

audio.addEventListener("play", () => {
  if (mode === "audio") setStatus("PLAYING", "playing");
});

audio.addEventListener("pause", () => {
  if (mode === "audio" && !audio.ended) setStatus("PAUSED", "paused");
});

audio.addEventListener("ended", () => {
  if (mode === "audio") setStatus("COMPLETE", "online");
});

audio.addEventListener("error", switchToDemo);

// если файл не отдался за 1.5 с — демо-режим
window.addEventListener("load", () => {
  setTimeout(() => {
    if (mode === "audio" && audio.readyState === 0) switchToDemo();
  }, 1500);
});

requestAnimationFrame(loop);

/* =========================
   RESTART
========================= */

document.getElementById("restart-btn").addEventListener("click", () => {
  startGame();
  goToSection("intro");
});
