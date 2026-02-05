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

const audio = document.querySelector("#bgAudio");
const playPauseBtn = document.querySelector("#playPauseBtn");
const songLabel = document.querySelector("#songLabel");

if (audio && playPauseBtn) {
  const updateLabel = () => {
    if (songLabel) {
      songLabel.textContent = audio.src.includes("your-hindi-song")
        ? "Add a Hindi romantic song file"
        : "Now playing your song";
    }
  };
  updateLabel();

  const syncButton = () => {
    playPauseBtn.textContent = audio.paused ? "Play Song" : "Pause Song";
  };

  syncButton();

  playPauseBtn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play();
    } else {
      audio.pause();
    }
    syncButton();
  });

  audio.addEventListener("play", syncButton);
  audio.addEventListener("pause", syncButton);
}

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

  const links = document.querySelectorAll("a[href]");
  links.forEach((link) => {
    const url = link.getAttribute("href");
    if (!url || url.startsWith("#")) return;
    link.addEventListener("click", (e) => {
      const isYesToRose = url.includes("rose.html");
      if (!isYesToRose) return;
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
        document.body.classList.add("is-leaving");
      }, 8000);

      setTimeout(() => {
        clearInterval(lineTimer);
        window.location.href = url;
      }, 9000);
    });
  });
});
