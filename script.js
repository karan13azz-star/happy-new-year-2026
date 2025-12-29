const CORRECT_PASSWORD = 'SONUUU';

const countdownEl = document.getElementById('countdown');
const buttonsEl = document.getElementById('buttons');
const bookEl = document.getElementById('book');
const albumEl = document.getElementById('album');
const lockEl = document.getElementById('lock');
const mainContent = document.getElementById('mainContent');

let unlocked = false;

// PASSWORD
function checkPassword() {
  const input = document.getElementById('passwordInput').value;
  if (input === CORRECT_PASSWORD) {
    document.getElementById('passwordScreen').style.display = 'none';
    mainContent.classList.remove('hidden');
  }
}

// COUNTDOWN (REAL DATE)
const targetDate = new Date('January 1, 2026 00:00:00').getTime();


const timer = setInterval(() => {
  const now = Date.now();
  const distance = targetDate - now;

  if (distance <= 0) {
    clearInterval(timer);
    unlockEverything();
    return;
  }

  const d = Math.floor(distance / (1000 * 60 * 60 * 24));
  const h = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const m = Math.floor((distance / (1000 * 60)) % 60);
  const s = Math.floor((distance / 1000) % 60);

  countdownEl.innerText = `⏳ ${d}d ${h}h ${m}m ${s}s left`;
}, 1000);

// UNLOCK ALL AT 12 AM
function unlockEverything() {
  unlocked = true;
  countdownEl.innerText = '🎉 Happy New Year 2026 🎉';
  lockEl.style.display = 'none';
  buttonsEl.classList.remove('hidden');
  bookEl.classList.remove('hidden');
  startFireworks();
}

// SOUND (LOCKED)
function playFirework() {
  if (!unlocked) return;
  const audio = document.getElementById('fireAudio');
  audio.currentTime = 0;
  audio.play();
}

// BOOK
function flipPage() {
  if (!unlocked) return;
  bookEl.classList.toggle('open');
}

// ALBUM OPEN
function openAlbum() {
  if (!unlocked) return;

  mainContent.classList.add('hidden');
  mainContent.style.display = 'none'; // FORCE hide

  albumEl.classList.remove('hidden');
}


// BACK BUTTON FIXED
function goBack() {
  albumEl.classList.add('hidden');

  mainContent.classList.remove('hidden');
  mainContent.style.display = 'flex'; // FORCE visibility
}

// FIREWORKS
const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');
canvas.width = innerWidth;
canvas.height = innerHeight;

let fireworksActive = false;

function startFireworks() {
  fireworksActive = true;
}

setInterval(() => {
  if (!fireworksActive) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < 80; i++) {
    ctx.beginPath();
    ctx.arc(
      Math.random() * canvas.width,
      Math.random() * canvas.height * 0.5,
      2.5,
      0,
      Math.PI * 2
    );
    ctx.fillStyle = `hsl(${Math.random() * 360},100%,60%)`;
    ctx.fill();
  }
}, 900);

// FULLSCREEN IMAGE VIEW
document.querySelectorAll('.gallery img').forEach(img => {
  img.addEventListener('click', () => {
    const overlay = document.createElement('div');
    overlay.className = 'image-overlay';
    overlay.innerHTML = `<img src="${img.src}">`;
    overlay.onclick = () => overlay.remove();
    document.body.appendChild(overlay);
  });
});
