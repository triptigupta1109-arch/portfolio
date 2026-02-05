const noBtn = document.querySelector(".no-btn");
const noZone = document.querySelector(".no-zone");
const nopeMsg = document.querySelector(".nope-msg");

if (noBtn && noZone) {
  const messages = [
    "Nice try.",
    "Nope, not today.",
    "Button thoda shy hai.",
    "Try again, Puneet's heart says yes.",
    "Plot twist: you're meant to click yes.",
    "Yeh love story 'no' accept nahi karti.",
    "Okay, okay, you can only choose yes."
  ];

  const corners = [
    { x: 0, y: 0 },
    { x: 1, y: 0 },
    { x: 0, y: 1 },
    { x: 1, y: 1 }
  ];
  let cornerIndex = 0;

  const moveNoButton = () => {
    const zoneRect = noZone.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    const pos = corners[cornerIndex % corners.length];
    cornerIndex += 1;

    const maxX = Math.max(0, zoneRect.width - btnRect.width);
    const maxY = Math.max(0, zoneRect.height - btnRect.height);
    const left = pos.x * maxX;
    const top = pos.y * maxY;

    noBtn.style.position = "absolute";
    noBtn.style.left = `${left}px`;
    noBtn.style.top = `${top}px`;

    if (nopeMsg) {
      nopeMsg.textContent = messages[Math.floor(Math.random() * messages.length)];
    }
  };

  noBtn.addEventListener("mouseenter", moveNoButton);
  noBtn.addEventListener("click", moveNoButton);
}

const hearts = document.querySelectorAll(".heart");
hearts.forEach((heart) => {
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.animationDelay = `${Math.random() * 5}s`;
});

const SONG_SRC = "assets/your-hindi-song.mp3";
let audio = document.querySelector("#bgAudio");
const playPauseBtn = document.querySelector("#playPauseBtn");
const songLabel = document.querySelector("#songLabel");
const STORAGE_KEY = "bgMusicOn";

if (!audio) {
  audio = document.createElement("audio");
  audio.id = "bgAudio";
  audio.src = SONG_SRC;
  audio.preload = "auto";
  audio.loop = true;
  document.body.appendChild(audio);
}

let fabBtn = document.querySelector("#musicFab");
if (!fabBtn) {
  fabBtn = document.createElement("button");
  fabBtn.id = "musicFab";
  fabBtn.className = "music-fab";
  document.body.appendChild(fabBtn);
}

const updateLabel = () => {
  if (songLabel) {
    songLabel.textContent = audio.src.includes("your-hindi-song")
      ? "Add a Hindi romantic song file"
      : "Now playing your song";
  }
};
updateLabel();

const syncButton = () => {
  if (playPauseBtn) {
    playPauseBtn.textContent = audio.paused ? "Play Song" : "Pause Song";
  }
  if (fabBtn) {
    fabBtn.textContent = audio.paused ? "Play Music" : "Pause Music";
  }
};

const ensurePlay = () => {
  audio.volume = 0.9;
  const playPromise = audio.play();
  if (playPromise && playPromise.catch) {
    playPromise.catch(() => {
      if (songLabel) {
        songLabel.textContent = "Song not loaded. Check filename in assets/";
      }
    });
  }
};

const togglePlay = () => {
  if (audio.paused) {
    ensurePlay();
    localStorage.setItem(STORAGE_KEY, "1");
  } else {
    audio.pause();
    localStorage.setItem(STORAGE_KEY, "0");
  }
  syncButton();
};

fabBtn.addEventListener("click", togglePlay);
if (playPauseBtn) {
  playPauseBtn.addEventListener("click", togglePlay);
}

audio.addEventListener("play", syncButton);
audio.addEventListener("pause", syncButton);
audio.addEventListener("error", () => {
  if (songLabel) {
    songLabel.textContent = "Song file not found. Check assets/ filename.";
  }
});

if (localStorage.getItem(STORAGE_KEY) === "1") {
  ensurePlay();
}
syncButton();
document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("is-loaded");
  // Lightbox for photos
  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.innerHTML = `
    <button class="lightbox-close">Close</button>
    <img src="" alt="Full view" />
  `;
  document.body.appendChild(lightbox);
  const lightboxImg = lightbox.querySelector("img");
  const closeBtn = lightbox.querySelector(".lightbox-close");

  document.querySelectorAll(".photo-img").forEach((img) => {
    img.addEventListener("click", () => {
      if (lightboxImg) lightboxImg.src = img.src;
      lightbox.classList.add("open");
    });
  });
  const closeLightbox = () => lightbox.classList.remove("open");
  lightbox.addEventListener("click", closeLightbox);
  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  // Floating hearts background
  const heartsLayer = document.createElement("div");
  heartsLayer.className = "floating-hearts";
  for (let i = 0; i < 36; i += 1) {
    const heart = document.createElement("span");
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.animationDelay = `${Math.random() * 6}s`;
    heart.style.animationDuration = `${8 + Math.random() * 6}s`;
    heartsLayer.appendChild(heart);
  }
  document.body.appendChild(heartsLayer);

  const starsLayer = document.createElement("div");
  starsLayer.className = "floating-stars";
  for (let i = 0; i < 24; i += 1) {
    const star = document.createElement("i");
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * 4}s`;
    starsLayer.appendChild(star);
  }
  document.body.appendChild(starsLayer);

  const petalLayer = document.createElement("div");
  petalLayer.className = "petal-field";
  for (let i = 0; i < 16; i += 1) {
    const petal = document.createElement("span");
    petal.className = "petal-float";
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDelay = `${Math.random() * 6}s`;
    petal.style.animationDuration = `${7 + Math.random() * 6}s`;
    petalLayer.appendChild(petal);
  }
  document.body.appendChild(petalLayer);

  // Sparkle trail
  let lastSparkle = 0;
  document.addEventListener("mousemove", (e) => {
    const now = Date.now();
    if (now - lastSparkle < 60) return;
    lastSparkle = now;
    const sparkle = document.createElement("div");
    sparkle.className = "sparkle";
    sparkle.style.left = `${e.clientX}px`;
    sparkle.style.top = `${e.clientY}px`;
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 800);
  });

  // Long-distance floating icons
  const ldLayer = document.createElement("div");
  ldLayer.className = "ld-icons";
  const icons = ["📞", "✈️", "📍", "💗", "🗺️"];
  icons.forEach((icon, i) => {
    const span = document.createElement("span");
    span.textContent = icon;
    span.style.left = `${10 + i * 18}%`;
    span.style.top = `${15 + (i % 2) * 20}%`;
    ldLayer.appendChild(span);
  });
  document.body.appendChild(ldLayer);

  // Force all videos to stay muted (no audio allowed) and hide native volume UI
  document.querySelectorAll("video").forEach((vid) => {
    vid.controls = false;
    vid.muted = true;
    vid.volume = 0;
    vid.defaultMuted = true;
    vid.setAttribute("muted", "");
    vid.addEventListener("volumechange", () => {
      vid.muted = true;
      vid.volume = 0;
    });
    vid.addEventListener("playing", () => {
      vid.muted = true;
      vid.volume = 0;
    });
    vid.addEventListener("click", () => {
      if (vid.paused) {
        vid.play();
      } else {
        vid.pause();
      }
    });

    const parent = vid.parentElement;
    if (parent && parent.classList.contains("polaroid") && !parent.querySelector(".fs-btn")) {
      const btn = document.createElement("button");
      btn.className = "fs-btn";
      btn.type = "button";
      btn.textContent = "Fullscreen";
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (vid.requestFullscreen) {
          vid.requestFullscreen();
        }
      });
      parent.appendChild(btn);
    }
  });

  const sections = Array.from(document.querySelectorAll(".page-section"));
  const showSection = (id) => {
    sections.forEach((sec) => sec.classList.remove("active"));
    const target = document.querySelector(id);
    if (target) {
      target.classList.add("active");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleHash = () => {
    const hash = window.location.hash || "#main";
    showSection(hash);
  };

  window.addEventListener("hashchange", handleHash);
  handleHash();

  const links = document.querySelectorAll("a[href^=\"#\"]");
  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      const target = link.getAttribute("href");
      if (!target) return;
      const isJourneyStart = link.getAttribute("data-journey") === "start";
      if (!isJourneyStart) return;
      e.preventDefault();

      // Bunny overlay only before Rose Day
      const overlay = document.createElement("div");
      overlay.className = "transition-overlay active";
      overlay.innerHTML = `
        <div class="overlay-card">
          <img class="bunny" src="assets/bunny.svg" alt="Cute bunny" />
          <div class="overlay-text">Let’s start this journey</div>
          <div class="speech" id="bunnyLine">Ready for our love ride?</div>
        </div>
      `;
      document.body.appendChild(overlay);

      const lines = [
        "Ready for our love ride?",
        "Puneet, hold my hand tight.",
        "Petals flying, hearts shining.",
        "From today, it’s all us.",
        "Let’s begin Day 1 together."
      ];
      let idx = 0;
      const lineEl = overlay.querySelector("#bunnyLine");
      const lineTimer = setInterval(() => {
        idx = (idx + 1) % lines.length;
        if (lineEl) lineEl.textContent = lines[idx];
      }, 1600);

      for (let i = 0; i < 18; i += 1) {
        const petal = document.createElement("span");
        petal.className = "petal";
        petal.style.left = `${10 + Math.random() * 80}%`;
        petal.style.top = `${20 + Math.random() * 20}%`;
        petal.style.animationDelay = `${Math.random() * 0.5}s`;
        overlay.appendChild(petal);
      }

      setTimeout(() => {
        clearInterval(lineTimer);
        overlay.remove();
        window.location.hash = target;
      }, 8500);
    });
  });
});
