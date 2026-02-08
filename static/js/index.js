// 🎵 PLAYER RETRÔ
const musics = [
  {
    title: "",
    src: "/static/music/musica.mp3",
    cover: "/static/music/garupa.jpg"
  },
];

let currentMusic = 0;

const audio = document.getElementById("audio");
const cover = document.getElementById("cover");
const title = document.getElementById("music-title");
const progress = document.getElementById("progress");
const vinyl = document.querySelector(".vinyl");

function loadMusic() {
  audio.src = musics[currentMusic].src;
  cover.src = musics[currentMusic].cover;
  title.innerText = musics[currentMusic].title;
}

function toggleMusic() {
  if (audio.paused) {
    audio.play();
    vinyl.classList.add("spinning");
  } else {
    audio.pause();
    vinyl.classList.remove("spinning");
  }
}

function nextMusic() {
  currentMusic = (currentMusic + 1) % musics.length;
  loadMusic();
  audio.play();
  vinyl.classList.add("spinning");
}

function prevMusic() {
  currentMusic = (currentMusic - 1 + musics.length) % musics.length;
  loadMusic();
  audio.play();
  vinyl.classList.add("spinning");
}

audio.addEventListener("timeupdate", () => {
  progress.value = (audio.currentTime / audio.duration) * 100 || 0;
});

progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

loadMusic();

function clearAllActives() {
  document.querySelectorAll(".slide.active").forEach(slide => {
    slide.classList.remove("active");
  });
}


document.querySelectorAll(".carousel").forEach(carousel => {

  const track = carousel.querySelector(".carousel-track");
  const slides = carousel.querySelectorAll(".slide");
  const dotsContainer = carousel.querySelector(".carousel-dots");

  let index = 0;
  let startX = 0;

  const MAX_DOTS = 6;

// cria sempre 6 bolinhas
for (let i = 0; i < MAX_DOTS; i++) {
  const dot = document.createElement("button");

  dot.addEventListener("click", () => {
    // pula para o slide correspondente do "ciclo"
    index = Math.floor(index / MAX_DOTS) * MAX_DOTS + i;

    // garante que não passe do total de slides
    if (index >= slides.length) {
      index = slides.length - 1;
    }

    update();
  });

  dotsContainer.appendChild(dot);
}

const dots = dotsContainer.querySelectorAll("button");


  function update() {
  const slideWidth = carousel.offsetWidth + 16;
  track.style.transform = `translateX(${-index * slideWidth}px)`;

  slides.forEach(s => s.classList.remove("active"));
  slides[index].classList.add("active");

  // ativa bolinha cíclica
  dots.forEach(d => d.classList.remove("active"));
  const activeDot = index % MAX_DOTS;
  dots[activeDot].classList.add("active");
}


  // 👉 SWIPE
  carousel.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
  });

  carousel.addEventListener("touchend", e => {
    swipe(e.changedTouches[0].clientX);
  });

  carousel.addEventListener("mousedown", e => {
    startX = e.clientX;
  });

  carousel.addEventListener("mouseup", e => {
    swipe(e.clientX);
  });

  function swipe(endX) {
    const diff = startX - endX;

    if (diff > 50 && index < slides.length - 1) index++;
    if (diff < -50 && index > 0) index--;

    update();
  }

});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    const carousel = entry.target;
    const slides = carousel.querySelectorAll(".slide");

    if (!entry.isIntersecting) {
      slides.forEach(s => s.classList.remove("active"));
    } else {
      const active = carousel.querySelector(".slide.active");
      if (!active && slides.length) {
        slides[0].classList.add("active");
      }
    }
  });
}, {
  threshold: 1
});

document.querySelectorAll(".carousel").forEach(carousel => {
  observer.observe(carousel);
});


