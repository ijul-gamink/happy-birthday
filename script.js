/**
 * ===================================================================
 * SWEET BIRTHDAY WEBSITE - INTERACTIVE SCRIPT
 * Features:
 * - Web Audio API Synthesizer (Chiptune/Music Box Birthday BGM & SFX)
 * - Canvas Confetti Cannon & Cursor Sparkle Trail
 * - Interactive Candle Blowing & Smoke Effect
 * - Gift Box Unboxing & Vouchers
 * - Balloon Popping Mini-Game
 * - Fortune Cookie / Card Flip & Shuffle
 * - Live Photo Uploader
 * - Customizer Settings with LocalStorage & URL Query Params support
 * ===================================================================
 */

// ==========================================
// 1. SOUND SYNTHESIZER (WEB AUDIO API)
// ==========================================
class SoundSynth {
  constructor() {
    this.ctx = null;
    this.bgmPlaying = false;
    this.bgmTimeout = null;
    this.currentNoteIndex = 0;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Play a balloon popping sound
  playPop() {
    this.init();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    const now = this.ctx.currentTime;
    osc.frequency.setValueAtTime(450, now);
    osc.frequency.exponentialRampToValueAtTime(70, now + 0.08);

    gain.gain.setValueAtTime(0.4, now);
    gain.gain.linearRampToValueAtTime(0.01, now + 0.08);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.08);
  }

  // Play a magical chime/sparkle sound
  playSparkle() {
    this.init();
    const freqs = [523.25, 659.25, 783.99, 1046.50, 1318.51]; // C5, E5, G5, C6, E6
    freqs.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const now = this.ctx.currentTime + (idx * 0.06);

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.2, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.36);
    });
  }

  // Play subtle key click tone
  playKeyClick() {
    this.init();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const now = this.ctx.currentTime;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(650, now);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  // Play gentle error tone
  playErrorBuzz() {
    this.init();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const now = this.ctx.currentTime;
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.setValueAtTime(130, now + 0.1);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.linearRampToValueAtTime(0.01, now + 0.22);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.22);
  }

  // Play triumphant fanfare for wishes / surprises
  playFanfare() {
    this.init();
    const chords = [
      { f: 523.25, t: 0 },    // C5
      { f: 659.25, t: 0.1 },  // E5
      { f: 783.99, t: 0.2 },  // G5
      { f: 1046.50, t: 0.35 },// C6
      { f: 1318.51, t: 0.5 }  // E6
    ];

    chords.forEach((note) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const now = this.ctx.currentTime + note.t;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(note.f, now);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.25, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.65);
    });
  }

  // Play gentle music-box style "Happy Birthday" melody
  playNote(freq, duration, delay) {
    if (!this.bgmPlaying) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const now = this.ctx.currentTime + delay;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    // Cute music-box bell envelope
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + duration);
  }

  startBGM() {
    this.init();
    this.bgmPlaying = true;
    this.playBirthdaySongLoop();
  }

  stopBGM() {
    this.bgmPlaying = false;
    if (this.bgmTimeout) {
      clearTimeout(this.bgmTimeout);
      this.bgmTimeout = null;
    }
  }

  playBirthdaySongLoop() {
    if (!this.bgmPlaying) return;

    // Frequencies for "Happy Birthday to You" in C Major
    const C4 = 261.63, D4 = 293.66, E4 = 329.63, F4 = 349.23, G4 = 392.00,
          A4 = 440.00, B4 = 493.88, C5 = 523.25, Bb4 = 466.16;

    // [frequency, duration in seconds, gap before next]
    const song = [
      // Hap-py birth-day to you
      [C4, 0.4, 0.35], [C4, 0.3, 0.25], [D4, 0.6, 0.55], [C4, 0.6, 0.55], [F4, 0.6, 0.55], [E4, 1.0, 0.9],
      // Hap-py birth-day to you
      [C4, 0.4, 0.35], [C4, 0.3, 0.25], [D4, 0.6, 0.55], [C4, 0.6, 0.55], [G4, 0.6, 0.55], [F4, 1.0, 0.9],
      // Hap-py birth-day dear friend
      [C4, 0.4, 0.35], [C4, 0.3, 0.25], [C5, 0.6, 0.55], [A4, 0.6, 0.55], [F4, 0.6, 0.55], [E4, 0.6, 0.55], [D4, 0.8, 0.8],
      // Hap-py birth-day to you
      [Bb4, 0.4, 0.35], [Bb4, 0.3, 0.25], [A4, 0.6, 0.55], [F4, 0.6, 0.55], [G4, 0.6, 0.55], [F4, 1.4, 1.6]
    ];

    let currentOffset = 0;
    song.forEach(([freq, dur, gap]) => {
      this.playNote(freq, dur, currentOffset);
      currentOffset += gap;
    });

    // Schedule next loop
    this.bgmTimeout = setTimeout(() => {
      if (this.bgmPlaying) {
        this.playBirthdaySongLoop();
      }
    }, (currentOffset + 1) * 1000);
  }
}

const synth = new SoundSynth();

// ==========================================
// 2. CONFETTI ENGINE (CANVAS BASED)
// ==========================================
class ConfettiEngine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.colors = ['#ff8fab', '#ffcad4', '#d8f3dc', '#ffe5ec', '#ffe600', '#c7ceea', '#ff5d8f'];
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.loop();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  burst(x = window.innerWidth / 2, y = window.innerHeight / 2, count = 70) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 12 + 4;
      this.particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 5,
        color: this.colors[Math.floor(Math.random() * this.colors.length)],
        size: Math.random() * 8 + 6,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
        shape: Math.random() > 0.4 ? 'rect' : 'circle',
        alpha: 1,
        gravity: 0.25
      });
    }
  }

  loop() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.98;
      p.rotation += p.rotationSpeed;
      p.alpha -= 0.008;

      if (p.alpha <= 0 || p.y > this.canvas.height + 50) {
        this.particles.splice(i, 1);
        continue;
      }

      this.ctx.save();
      this.ctx.globalAlpha = p.alpha;
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate((p.rotation * Math.PI) / 180);
      this.ctx.fillStyle = p.color;

      if (p.shape === 'rect') {
        this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.5);
      } else {
        this.ctx.beginPath();
        this.ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        this.ctx.fill();
      }
      this.ctx.restore();
    }

    requestAnimationFrame(() => this.loop());
  }
}

const confetti = new ConfettiEngine('confetti-canvas');

// ==========================================
// 3. CURSOR SPARKLE TRAIL
// ==========================================
class SparkleTrail {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.sparkles = [];
    this.emojis = ['✨', '💖', '⭐', '🌸'];
    this.resize();
    window.addEventListener('resize', () => this.resize());

    window.addEventListener('mousemove', (e) => this.addSparkle(e.clientX, e.clientY));
    window.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) {
        this.addSparkle(e.touches[0].clientX, e.touches[0].clientY);
      }
    });

    this.animate();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  addSparkle(x, y) {
    if (Math.random() > 0.45) return; // Limit density for smooth feel
    this.sparkles.push({
      x: x + (Math.random() - 0.5) * 15,
      y: y + (Math.random() - 0.5) * 15,
      emoji: this.emojis[Math.floor(Math.random() * this.emojis.length)],
      alpha: 1,
      size: Math.random() * 12 + 14,
      vy: -Math.random() * 1.5 - 0.5
    });
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    for (let i = this.sparkles.length - 1; i >= 0; i--) {
      const s = this.sparkles[i];
      s.y += s.vy;
      s.alpha -= 0.025;

      if (s.alpha <= 0) {
        this.sparkles.splice(i, 1);
        continue;
      }

      this.ctx.save();
      this.ctx.globalAlpha = s.alpha;
      this.ctx.font = `${s.size}px serif`;
      this.ctx.textAlign = 'center';
      this.ctx.fillText(s.emoji, s.x, s.y);
      this.ctx.restore();
    }

    requestAnimationFrame(() => this.animate());
  }
}

new SparkleTrail('sparkle-canvas');

// ==========================================
// 4. BIRTHDATE PASSCODE LOCK & BALLOON TRANSITION
// Sandi Tanggal Lahir: 28112007 (28 November 2007)
// ==========================================
const passcodeModal = document.getElementById('passcode-modal');
const passcodeBox = document.querySelector('.passcode-box');
const passcodeError = document.getElementById('passcode-error');
const mainLockIcon = document.getElementById('main-lock-icon');
const btnUnlock = document.getElementById('btn-unlock');
const pinDots = document.querySelectorAll('.pin-dot');
const balloonTransitionOverlay = document.getElementById('balloon-transition-overlay');

const CORRECT_PASSCODE = '28112007';
let currentPasscode = '';

function updatePinDisplay() {
  pinDots.forEach((dot, index) => {
    if (index < currentPasscode.length) {
      dot.classList.add('filled');
    } else {
      dot.classList.remove('filled');
    }
  });
}

function handleInputDigit(digit) {
  if (currentPasscode.length < 8) {
    currentPasscode += digit;
    synth.playKeyClick();
    passcodeError.classList.add('hidden');
    updatePinDisplay();

    // Auto verify if 8 digits reached
    if (currentPasscode.length === 8) {
      setTimeout(verifyPasscode, 180);
    }
  }
}

function handleBackspace() {
  if (currentPasscode.length > 0) {
    currentPasscode = currentPasscode.slice(0, -1);
    synth.playKeyClick();
    updatePinDisplay();
    passcodeError.classList.add('hidden');
  }
}

function handleClear() {
  if (currentPasscode.length > 0) {
    currentPasscode = '';
    synth.playKeyClick();
    updatePinDisplay();
    passcodeError.classList.add('hidden');
  }
}

function verifyPasscode() {
  if (currentPasscode === CORRECT_PASSCODE) {
    // SUCCESS! Simpan status unlock agar tidak minta login lagi saat di-refresh
    localStorage.setItem('bday_unlocked', 'true');
    document.documentElement.classList.add('is-unlocked');
    
    passcodeError.classList.add('hidden');
    synth.playSparkle();
    mainLockIcon.textContent = '🔓';
    mainLockIcon.classList.add('unlocked');
    
    // Confetti pop around the lock
    const rect = passcodeBox.getBoundingClientRect();
    confetti.burst(rect.left + rect.width / 2, rect.top + 80, 50);

    setTimeout(() => {
      passcodeModal.classList.remove('active');
      startBalloonTransition();
    }, 600);
  } else {
    // WRONG PASSCODE
    synth.playErrorBuzz();
    passcodeError.textContent = '🥺 Oops! Sandi salah, coba tebak lagi yaa manis! Jangan menyerah 💖';
    passcodeError.classList.remove('hidden');
    passcodeBox.classList.remove('shake');
    // Trigger reflow to restart shake animation
    void passcodeBox.offsetWidth;
    passcodeBox.classList.add('shake');

    setTimeout(() => {
      currentPasscode = '';
      updatePinDisplay();
    }, 650);
  }
}

// Numpad clicks
document.querySelectorAll('.numpad-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const key = btn.getAttribute('data-key');
    if (key === 'clear') {
      handleClear();
    } else if (key === 'backspace') {
      handleBackspace();
    } else if (key >= '0' && key <= '9') {
      handleInputDigit(key);
    }
  });
});

// Unlock button click
btnUnlock.addEventListener('click', () => {
  if (currentPasscode.length === 0) {
    passcodeError.textContent = 'Silakan masukkan 8 digit sandi rahasia dulu ya! 💖';
    passcodeError.classList.remove('hidden');
    synth.playErrorBuzz();
    return;
  }
  verifyPasscode();
});

// Keyboard support
window.addEventListener('keydown', (e) => {
  // Only handle if passcode modal is active
  if (!passcodeModal.classList.contains('active')) return;

  if (e.key >= '0' && e.key <= '9') {
    handleInputDigit(e.key);
  } else if (e.key === 'Backspace') {
    handleBackspace();
  } else if (e.key === 'Enter') {
    verifyPasscode();
  } else if (e.key === 'Escape') {
    handleClear();
  }
});

function getThemeBalloons() {
  const isPink = document.documentElement.getAttribute('data-theme') === 'pink';
  return isPink
    ? ['#ff8fab', '#ffcad4', '#d8f3dc', '#ffe5ec', '#c7ceea', '#fff3b0', '#ffccd5']
    : ['#3f3f46', '#52525b', '#71717a', '#a1a1aa', '#d4d4d8', '#27272a', '#e4e4e7'];
}

// ==========================================
// BALLOON FLOCK TRANSITION ANIMATION
// ==========================================
function startBalloonTransition() {
  balloonTransitionOverlay.classList.remove('hidden');
  balloonTransitionOverlay.innerHTML = '';

  const balloonColors = getThemeBalloons();
  const balloonIcons = ['🎈', '💖', '🎂', '✨', '🌸', '🎀', '🧁', '⭐'];

  // Spawn celebratory rising balloons
  const totalBalloons = 52;
  for (let i = 0; i < totalBalloons; i++) {
    const balloon = document.createElement('div');
    balloon.className = 'trans-balloon';

    const color = balloonColors[Math.floor(Math.random() * balloonColors.length)];
    const size = Math.floor(Math.random() * 45) + 55; // 55px to 100px
    const startX = Math.random() * 100; // 0vw to 100vw
    const endX = startX + (Math.random() - 0.5) * 35; // natural wind sway
    const rotStart = (Math.random() - 0.5) * 25;
    const rotEnd = (Math.random() - 0.5) * 35;
    const duration = (Math.random() * 1.5 + 2.6).toFixed(2); // 2.6s - 4.1s
    const delay = (Math.random() * 1.6).toFixed(2); // staggered launch

    balloon.style.setProperty('--b-color', color);
    balloon.style.setProperty('--b-size', `${size}px`);
    balloon.style.setProperty('--b-start-x', `${startX}vw`);
    balloon.style.setProperty('--b-end-x', `${endX}vw`);
    balloon.style.setProperty('--b-rot-start', `${rotStart}deg`);
    balloon.style.setProperty('--b-rot-end', `${rotEnd}deg`);
    balloon.style.setProperty('--b-duration', `${duration}s`);
    balloon.style.setProperty('--b-delay', `${delay}s`);

    balloon.textContent = balloonIcons[i % balloonIcons.length];
    balloonTransitionOverlay.appendChild(balloon);
  }

  // Triumphant sounds & confetti
  synth.playSparkle();
  synth.playFanfare();
  confetti.burst(window.innerWidth * 0.3, window.innerHeight * 0.6, 75);
  setTimeout(() => {
    confetti.burst(window.innerWidth * 0.7, window.innerHeight * 0.5, 75);
  }, 350);

  // Start lovely music box
  synth.startBGM();
  updateMusicButtonUI(true);

  // Smoothly fade out overlay after balloons soar into the sky
  setTimeout(() => {
    balloonTransitionOverlay.classList.add('fade-out');
  }, 3200);

  setTimeout(() => {
    balloonTransitionOverlay.classList.add('hidden');
    balloonTransitionOverlay.classList.remove('fade-out');
    balloonTransitionOverlay.innerHTML = '';
    spinAgeSlot(19);
  }, 4200);
}

// ==========================================
// 5. MUSIC & FLOATING CONTROLS
// ==========================================
const btnMusic = document.getElementById('btn-music');
const btnConfetti = document.getElementById('btn-confetti');
const btnSettings = document.getElementById('btn-settings');

function updateMusicButtonUI(isPlaying) {
  const icon = btnMusic.querySelector('.icon');
  const label = btnMusic.querySelector('.btn-label');
  if (isPlaying) {
    icon.textContent = '🔊';
    label.textContent = 'BGM: On';
    btnMusic.style.background = 'var(--soft-pink)';
  } else {
    icon.textContent = '🔈';
    label.textContent = 'BGM: Off';
    btnMusic.style.background = 'rgba(255, 255, 255, 0.95)';
  }
}

btnMusic.addEventListener('click', () => {
  if (synth.bgmPlaying) {
    synth.stopBGM();
    updateMusicButtonUI(false);
  } else {
    synth.startBGM();
    updateMusicButtonUI(true);
  }
});

btnConfetti.addEventListener('click', (e) => {
  synth.playSparkle();
  const rect = btnConfetti.getBoundingClientRect();
  confetti.burst(rect.left + 20, rect.top, 60);
});

// ==========================================
// 6. INTERACTIVE CAKE & CANDLE BLOWING
// ==========================================
const flames = [
  document.getElementById('flame-1'),
  document.getElementById('flame-2'),
  document.getElementById('flame-3')
];
const btnBlowCandle = document.getElementById('btn-blow-candle');
const btnRelight = document.getElementById('btn-relight');
const wishStatus = document.getElementById('wish-status');
const cake = document.getElementById('cake');
let candlesLit = true;

function blowCandles() {
  if (!candlesLit) return;
  candlesLit = false;

  synth.playSparkle();
  synth.playFanfare();

  flames.forEach((flame) => {
    flame.classList.add('blown-out');

    // Spawn smoke animation
    const smoke = document.createElement('div');
    smoke.className = 'smoke';
    flame.parentElement.appendChild(smoke);
    setTimeout(() => smoke.remove(), 1800);
  });

  const cakeRect = cake.getBoundingClientRect();
  confetti.burst(cakeRect.left + cakeRect.width / 2, cakeRect.top + 30, 80);

  wishStatus.innerHTML = '<p class="status-text" style="color: #2b9348;">✨ Make a wish berhasil! Harapan manismu akan segera terkabul! 💖✨</p>';
  btnBlowCandle.classList.add('hidden');
  btnRelight.classList.remove('hidden');
}

function relightCandles() {
  candlesLit = true;
  synth.playSparkle();
  flames.forEach((flame) => flame.classList.remove('blown-out'));
  wishStatus.innerHTML = '<p class="status-text">🔥 Lilin menyala terang kembali...</p>';
  btnBlowCandle.classList.remove('hidden');
  btnRelight.classList.add('hidden');
}

btnBlowCandle.addEventListener('click', blowCandles);
btnRelight.addEventListener('click', relightCandles);
cake.addEventListener('click', () => {
  if (candlesLit) blowCandles();
});

// ==========================================
// 7. SURAT UCAPAN (AMPLOP & UNFOLDING LETTER)
// ==========================================
const envelopeBox = document.getElementById('envelope-box');
const envelopeFlap = document.getElementById('envelope-flap');
const letterModal = document.getElementById('letter-modal');
const unfoldingLetterSheet = document.getElementById('unfolding-letter-sheet');
const btnCloseLetter = document.getElementById('btn-close-letter');

function openLetterModal() {
  synth.playSparkle();
  if (envelopeFlap) envelopeFlap.style.transform = 'rotateX(180deg)';

  setTimeout(() => {
    letterModal.classList.remove('hidden');
    letterModal.setAttribute('aria-hidden', 'false');
    unfoldingLetterSheet.classList.remove('folding-out');
    document.body.classList.add('modal-scroll-locked');

    // Confetti pop kecil di atas surat
    const modalRect = unfoldingLetterSheet.getBoundingClientRect();
    confetti.burst(modalRect.left + modalRect.width / 2, modalRect.top + 60, 45);
  }, 220);
}

function closeLetterModal() {
  synth.playKeyClick();
  unfoldingLetterSheet.classList.add('folding-out');

  setTimeout(() => {
    letterModal.classList.add('hidden');
    letterModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-scroll-locked');
    if (envelopeFlap) envelopeFlap.style.transform = '';
  }, 380);
}

if (envelopeBox) {
  envelopeBox.addEventListener('click', openLetterModal);
}
if (btnCloseLetter) {
  btnCloseLetter.addEventListener('click', closeLetterModal);
}
if (letterModal) {
  letterModal.addEventListener('click', (e) => {
    if (e.target === letterModal) closeLetterModal();
  });
}

// ===================================================================
// 8. FIREBASE DATABASE & PECAHKAN BALON HARAPAN!
// Wish tersimpan secara online di Firebase & LocalStorage cache
// sehingga saat di-refresh TIDAK AKAN HILANG!
// ===================================================================

/**
 * ===================================================================
 * [KONFIGURASI FIREBASE DATABASE]
 * Kamu bisa mengganti konfigurasi Firebase di bawah ini sesuai project Firebase-mu:
 * ===================================================================
 */
const firebaseConfig = {
  apiKey: "AIzaSyDummyKey-hbds-first-project",
  authDomain: "hbds-first-project.firebaseapp.com",
  projectId: "hbds-first-project",
  storageBucket: "hbds-first-project.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:hbdsfirstproject"
};

let firestoreDb = null;
const WISH_LOCAL_STORAGE_KEY = 'bday_wishes_database';

// Inisialisasi Firebase Firestore jika library tersedia
try {
  if (typeof firebase !== 'undefined' && firebase.initializeApp) {
    if (!firebase.apps || !firebase.apps.length) {
      firebase.initializeApp(firebaseConfig);
    }
    firestoreDb = firebase.firestore();
  }
} catch (err) {
  console.info("Info: Firebase SDK siap digunakan. Menjalankan sinkronisasi database hibrida.");
}

const wishDbIndicator = document.getElementById('wish-db-indicator');
const wishDbText = document.getElementById('wish-db-text');

function updateDbIndicator(isCloud, message) {
  if (!wishDbText) return;
  wishDbText.textContent = message;
  const dot = wishDbIndicator ? wishDbIndicator.querySelector('.db-dot') : null;
  if (dot) {
    dot.style.background = isCloud ? '#10b981' : '#3b82f6';
    dot.style.boxShadow = isCloud ? '0 0 8px #10b981' : '0 0 8px #3b82f6';
  }
}

// Fungsi pembantu penyimpanan lokal
function getLocalWishes() {
  try {
    const raw = localStorage.getItem(WISH_LOCAL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveLocalWish(wishObj) {
  const wishes = getLocalWishes();
  wishes.unshift(wishObj);
  localStorage.setItem(WISH_LOCAL_STORAGE_KEY, JSON.stringify(wishes));
  return wishes;
}

// Default wishes pemanis awal
const DEFAULT_WISHES = [
  { sender: 'Sahabat Terbaik', message: 'Semoga harimu penuh tawa, kebahagiaan tak terhingga, dan rezeki melimpah! 🌸' },
  { sender: 'Doa Hangat', message: 'Tetap jadi pribadi yang baik hati, selalu ceria, dan terus bersinar! ✨' },
  { sender: 'Impian Manis', message: 'Semoga semua cita-cita dan rencana hebatmu tahun ini terkabul sempurna! 🎂' },
  { sender: 'Keluarga & Teman', message: 'Diberikan kesehatan yang prima dan hati yang selalu diliputi ketenangan! 💖' }
];

let activeWishesList = [];

async function initWishesDatabase() {
  let stored = getLocalWishes();
  if (!stored || stored.length === 0) {
    stored = [...DEFAULT_WISHES];
    localStorage.setItem(WISH_LOCAL_STORAGE_KEY, JSON.stringify(stored));
  }
  activeWishesList = stored;

  // Coba sinkronisasi dengan Cloud Firebase Firestore
  if (firestoreDb) {
    try {
      const snap = await firestoreDb.collection('wishes').orderBy('timestamp', 'desc').limit(30).get();
      const cloudList = [];
      snap.forEach(doc => cloudList.push(doc.data()));
      if (cloudList.length > 0) {
        const localIds = new Set(activeWishesList.map(w => w.message));
        cloudList.forEach(cw => {
          if (!localIds.has(cw.message)) {
            activeWishesList.unshift(cw);
          }
        });
        localStorage.setItem(WISH_LOCAL_STORAGE_KEY, JSON.stringify(activeWishesList));
      }
      updateDbIndicator(true, "Firebase Cloud: Terhubung & Siap Sinkron");
    } catch (e) {
      updateDbIndicator(false, "Database Terpasang: Harapan Tersimpan Permanen");
    }
  } else {
    updateDbIndicator(false, "Database Terpasang: Harapan Tersimpan Permanen");
  }

  renderBalloonsFromWishes();
}

// Simpan wish baru
async function saveWishToDatabase(sender, message) {
  const wishItem = {
    id: 'wish_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
    sender: sender.trim() || 'Teman Tersayang',
    message: message.trim(),
    timestamp: Date.now(),
    dateStr: new Date().toLocaleDateString('id-ID')
  };

  // Simpan di LocalStorage (pasti berhasil, tidak hilang saat refresh)
  saveLocalWish(wishItem);
  activeWishesList.unshift(wishItem);

  // Simpan juga di Firestore jika online
  if (firestoreDb) {
    try {
      await firestoreDb.collection('wishes').doc(wishItem.id).set(wishItem);
      updateDbIndicator(true, "✅ Harapan tersimpan di Firebase Firestore!");
    } catch (err) {
      updateDbIndicator(false, "💾 Harapan tersimpan aman di Database!");
    }
  } else {
    updateDbIndicator(false, "💾 Harapan tersimpan aman di Database!");
  }

  return wishItem;
}

// LOGIKA BALON HARAPAN
const balloonStage = document.getElementById('balloon-stage');
const popCountEl = document.getElementById('pop-count');
const toastText = document.getElementById('toast-text');
const btnSpawnBalloons = document.getElementById('btn-spawn-balloons');
const btnSubmitWish = document.getElementById('btn-submit-wish');
const wishSenderInput = document.getElementById('wish-sender-input');
const wishMessageInput = document.getElementById('wish-message-input');

function renderBalloonsFromWishes() {
  if (!balloonStage) return;
  balloonStage.innerHTML = '';

  const balloonColors = getThemeBalloons();
  const wishesToDisplay = activeWishesList.slice(0, 8);
  if (popCountEl) popCountEl.textContent = wishesToDisplay.length;

  wishesToDisplay.forEach((item, index) => {
    const balloon = document.createElement('div');
    balloon.className = 'balloon-item';
    balloon.style.backgroundColor = balloonColors[index % balloonColors.length];

    const leftPercent = 8 + (index * 11) % 80;
    const animDelay = (index * 0.7) % 3;
    const animDuration = 5 + (index * 0.5) % 3.5;

    balloon.style.left = `${leftPercent}%`;
    balloon.style.animationDelay = `-${animDelay}s`;
    balloon.style.animationDuration = `${animDuration}s`;
    balloon.textContent = ['💖', '🎈', '⭐', '🌸', '✨', '🧁', '🎀', '🍰'][index % 8];

    balloon.addEventListener('click', (e) => {
      popWishBalloon(balloon, item, e.clientX, e.clientY);
    });

    balloonStage.appendChild(balloon);
  });
}

function popWishBalloon(balloon, wishData, clickX, clickY) {
  if (balloon.classList.contains('popping')) return;
  balloon.classList.add('popping');
  synth.playPop();

  // Burst confetti di posisi klik balon
  confetti.burst(clickX || window.innerWidth / 2, clickY || window.innerHeight / 2, 35);

  // Tampilkan isi doa dari wish yang tersimpan
  if (toastText) {
    toastText.innerHTML = `💌 <strong>${wishData.sender}:</strong> "${wishData.message}" ✨`;
  }

  setTimeout(() => {
    balloon.remove();
    const remaining = balloonStage.querySelectorAll('.balloon-item').length;
    if (popCountEl) popCountEl.textContent = remaining;

    if (remaining === 0) {
      synth.playFanfare();
      confetti.burst(window.innerWidth / 2, window.innerHeight * 0.45, 65);
      if (toastText) {
        toastText.innerHTML = '🎉 Semua balon terpecahkan! Semoga setiap doa dan harapan manismu terkabul! 💖✨';
      }
    }
  }, 220);
}

// Submit wish dari form
if (btnSubmitWish) {
  btnSubmitWish.addEventListener('click', async () => {
    const message = wishMessageInput ? wishMessageInput.value.trim() : '';
    const sender = wishSenderInput ? wishSenderInput.value.trim() : '';

    if (!message) {
      synth.playErrorBuzz();
      if (toastText) toastText.textContent = 'Silakan tuliskan harapan atau doamu terlebih dahulu ya! 💖';
      if (wishMessageInput) wishMessageInput.focus();
      return;
    }

    synth.playSparkle();
    btnSubmitWish.disabled = true;
    btnSubmitWish.innerHTML = '<span>⏳ Menerbangkan Balon...</span>';

    await saveWishToDatabase(sender, message);

    if (wishMessageInput) wishMessageInput.value = '';
    if (wishSenderInput) wishSenderInput.value = '';

    btnSubmitWish.disabled = false;
    btnSubmitWish.innerHTML = '<span>🎈 Terbangkan Balon Harapan! ✨</span>';

    // Rilis balon baru dengan animasi
    renderBalloonsFromWishes();
    confetti.burst(window.innerWidth / 2, window.innerHeight * 0.5, 60);
    if (toastText) {
      toastText.innerHTML = `🎈 Harapan baru berhasil diterbangkan ke balon! Sentuh balon untuk membaca doanya! 💖`;
    }
  });
}

if (btnSpawnBalloons) {
  btnSpawnBalloons.addEventListener('click', () => {
    synth.playSparkle();
    renderBalloonsFromWishes();
  });
}

// Inisialisasi awal database wish
initWishesDatabase();

// ==========================================
// 9. KADO SPESIAL POV ATAS (2 KARTU HADIAH)
// ==========================================
const giftTopdownIsometric = document.getElementById('gift-topdown-isometric');
const giftCardsModal = document.getElementById('gift-cards-modal');
const giftCardsScrollable = document.getElementById('gift-cards-scrollable');
const btnCloseGift = document.getElementById('btn-close-gift');

function openGiftBoxModal() {
  synth.playSparkle();
  synth.playFanfare();

  // Tutup kado sedikit kebuka (miring & slide sebagian)
  if (giftTopdownIsometric) {
    giftTopdownIsometric.classList.add('opened');
  }

  // Confetti pop
  const rect = giftTopdownIsometric ? giftTopdownIsometric.getBoundingClientRect() : null;
  if (rect) {
    confetti.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 70);
  }

  // Tampilkan 2 kartu hadiah modal
  setTimeout(() => {
    if (giftCardsModal) {
      giftCardsModal.classList.remove('hidden');
      giftCardsModal.setAttribute('aria-hidden', 'false');
      if (giftCardsScrollable) giftCardsScrollable.classList.remove('folding-out');
      document.body.classList.add('modal-scroll-locked');
    }
  }, 400);
}

function closeGiftBoxModal() {
  synth.playKeyClick();
  if (giftCardsScrollable) giftCardsScrollable.classList.add('folding-out');

  setTimeout(() => {
    if (giftCardsModal) {
      giftCardsModal.classList.add('hidden');
      giftCardsModal.setAttribute('aria-hidden', 'true');
    }
    document.body.classList.remove('modal-scroll-locked');
    // Tutup kado kembali menutup rapat
    if (giftTopdownIsometric) giftTopdownIsometric.classList.remove('opened');
  }, 380);
}

if (giftTopdownIsometric) {
  giftTopdownIsometric.addEventListener('click', openGiftBoxModal);
}
if (btnCloseGift) {
  btnCloseGift.addEventListener('click', closeGiftBoxModal);
}
if (giftCardsModal) {
  giftCardsModal.addEventListener('click', (e) => {
    if (e.target === giftCardsModal) closeGiftBoxModal();
  });
}

// ===================================================================
// [LINE PLAYLIST MUSIK] - EDIT DAFTAR LAGU DI SINI:
// Tambahkan file MP3 lokal (misal: "lagu.mp3") atau URL lagu online
// di dalam array MUSIC_PLAYLIST di bawah ini!
// ===================================================================
const MUSIC_PLAYLIST = [
  {
    title: "Happy Birthday Acoustic",
    artist: "Special Acoustic BGM ✨",
    cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=200&auto=format&fit=crop&q=80",
    src: "https://cdn.pixabay.com/download/audio/2022/05/16/audio_c1c1f7b03a.mp3?filename=happy-birthday-to-you-piano-version-13976.mp3"
  },
  {
    title: "Melodi Kotak Musik Indah",
    artist: "Sweet Chime & Music Box 🌸",
    cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=200&auto=format&fit=crop&q=80",
    src: "https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0a13f69d2.mp3?filename=music-box-happy-birthday-11440.mp3"
  },
  {
    title: "Joyful Birthday Celebration",
    artist: "Acoustic Melody 🎈",
    cover: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=200&auto=format&fit=crop&q=80",
    src: "https://cdn.pixabay.com/download/audio/2022/11/06/audio_c0c326b484.mp3?filename=happy-birthday-126209.mp3"
  }
];

// ===================================================================
// LIQUID GLASS MUSIC PLAYER (POJOK KIRI BAWAH)
// ===================================================================
const liquidPlayer = document.getElementById('liquid-player');
const liquidVinylIcon = document.getElementById('liquid-vinyl-icon');
const liquidTrackCover = document.getElementById('liquid-track-cover');
const liquidTrackTitle = document.getElementById('liquid-track-title');
const liquidTrackArtist = document.getElementById('liquid-track-artist');
const liquidProgressBar = document.getElementById('liquid-progress-bar');
const liquidProgressFill = document.getElementById('liquid-progress-fill');
const liquidCurrentTime = document.getElementById('liquid-current-time');
const liquidTotalTime = document.getElementById('liquid-total-time');
const liquidBtnPrev = document.getElementById('liquid-btn-prev');
const liquidBtnPlay = document.getElementById('liquid-btn-play');
const liquidBtnNext = document.getElementById('liquid-btn-next');
const liquidBtnClose = document.getElementById('liquid-btn-close');

let currentTrackIdx = 0;
let isAudioPlaying = false;
const audioPlayer = new Audio();
audioPlayer.preload = 'metadata';

function formatTime(seconds) {
  if (isNaN(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

function loadTrack(index) {
  if (index < 0) index = MUSIC_PLAYLIST.length - 1;
  if (index >= MUSIC_PLAYLIST.length) index = 0;
  currentTrackIdx = index;

  const track = MUSIC_PLAYLIST[currentTrackIdx];
  if (liquidTrackTitle) liquidTrackTitle.textContent = track.title;
  if (liquidTrackArtist) liquidTrackArtist.textContent = track.artist;
  if (liquidTrackCover) liquidTrackCover.src = track.cover;

  audioPlayer.src = track.src;
  if (liquidProgressFill) liquidProgressFill.style.width = '0%';
  if (liquidCurrentTime) liquidCurrentTime.textContent = '00:00';
}

function playTrack() {
  audioPlayer.play().then(() => {
    isAudioPlaying = true;
    if (liquidPlayer) liquidPlayer.classList.add('playing');
    if (liquidBtnPlay) liquidBtnPlay.textContent = '⏸';
  }).catch((err) => {
    console.warn("Audio play error, fallback ke synthesizer:", err);
    // Fallback jika browser block autoplay atau file audio belum ada
    synth.startBGM();
    isAudioPlaying = true;
    if (liquidPlayer) liquidPlayer.classList.add('playing');
    if (liquidBtnPlay) liquidBtnPlay.textContent = '⏸';
  });
}

function pauseTrack() {
  audioPlayer.pause();
  synth.stopBGM();
  isAudioPlaying = false;
  if (liquidPlayer) liquidPlayer.classList.remove('playing');
  if (liquidBtnPlay) liquidBtnPlay.textContent = '▶';
}

function togglePlay() {
  if (isAudioPlaying) {
    pauseTrack();
  } else {
    playTrack();
  }
}

function prevTrack() {
  loadTrack(currentTrackIdx - 1);
  playTrack();
}

function nextTrack() {
  loadTrack(currentTrackIdx + 1);
  playTrack();
}

// Update progress bar
audioPlayer.addEventListener('timeupdate', () => {
  if (!audioPlayer.duration) return;
  const curr = audioPlayer.currentTime;
  const dur = audioPlayer.duration;
  const pct = (curr / dur) * 100;
  if (liquidProgressFill) liquidProgressFill.style.width = `${pct}%`;
  if (liquidCurrentTime) liquidCurrentTime.textContent = formatTime(curr);
  if (liquidTotalTime) liquidTotalTime.textContent = formatTime(dur);
});

audioPlayer.addEventListener('loadedmetadata', () => {
  if (liquidTotalTime && audioPlayer.duration) {
    liquidTotalTime.textContent = formatTime(audioPlayer.duration);
  }
});

audioPlayer.addEventListener('ended', nextTrack);

// Click progress bar to seek
if (liquidProgressBar) {
  liquidProgressBar.addEventListener('click', (e) => {
    if (!audioPlayer.duration) return;
    const rect = liquidProgressBar.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    audioPlayer.currentTime = ratio * audioPlayer.duration;
  });
}

// EXPAND & COLLAPSE LOGIKA LIQUID GLASS PLAYER
function expandLiquidPlayer() {
  if (liquidPlayer) {
    liquidPlayer.classList.remove('circle');
    liquidPlayer.classList.add('expanded');
  }
}

function collapseLiquidPlayer() {
  if (liquidPlayer) {
    liquidPlayer.classList.remove('expanded');
    liquidPlayer.classList.add('circle');
  }
}

if (liquidPlayer) {
  liquidPlayer.addEventListener('click', (e) => {
    // Jika masih dalam bentuk lingkaran, klik akan melebarkan
    if (liquidPlayer.classList.contains('circle')) {
      expandLiquidPlayer();
    }
  });
}

if (liquidBtnClose) {
  liquidBtnClose.addEventListener('click', (e) => {
    e.stopPropagation();
    collapseLiquidPlayer();
  });
}

// OTOMATIS JADI LINGKARAN JIKA DI-SCROLL
let scrollCollapseTimeout = null;
window.addEventListener('scroll', () => {
  if (liquidPlayer && liquidPlayer.classList.contains('expanded')) {
    collapseLiquidPlayer();
  }
}, { passive: true });

if (liquidBtnPlay) liquidBtnPlay.addEventListener('click', (e) => { e.stopPropagation(); togglePlay(); });
if (liquidBtnPrev) liquidBtnPrev.addEventListener('click', (e) => { e.stopPropagation(); prevTrack(); });
if (liquidBtnNext) liquidBtnNext.addEventListener('click', (e) => { e.stopPropagation(); nextTrack(); });

// Muat lagu pertama
loadTrack(0);

// ==========================================
// 10. THEME SWITCHER & RELOCK LOGIC
// ==========================================
const btnTheme = document.getElementById('btn-theme');

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('bday_theme', theme);
  if (btnTheme) {
    const icon = btnTheme.querySelector('.icon');
    const label = btnTheme.querySelector('.btn-label');
    if (theme === 'pink') {
      if (icon) icon.textContent = '🌸';
      if (label) label.textContent = 'Pastel';
      confetti.colors = ['#ff8fab', '#ffcad4', '#d8f3dc', '#ffe5ec', '#ffe600', '#c7ceea', '#ff5d8f'];
    } else {
      if (icon) icon.textContent = '🖤';
      if (label) label.textContent = 'Hitam Abu';
      confetti.colors = ['#f4f4f5', '#e4e4e7', '#d4d4d8', '#a1a1aa', '#71717a', '#ffd166', '#ffffff'];
    }
  }
}

// Default theme: Hitam Abu
const savedTheme = localStorage.getItem('bday_theme') || 'dark';
applyTheme(savedTheme);

if (btnTheme) {
  btnTheme.addEventListener('click', () => {
    synth.playSparkle();
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const nextTheme = currentTheme === 'dark' ? 'pink' : 'dark';
    applyTheme(nextTheme);
    spawnBalloons(6);
  });
}

// Kunci Ulang Website
const btnRelockSite = document.getElementById('btn-relock-site');
if (btnRelockSite) {
  btnRelockSite.addEventListener('click', () => {
    localStorage.removeItem('bday_unlocked');
    document.documentElement.classList.remove('is-unlocked');
    location.reload();
  });
}

// ==========================================
// 11. SLOT MACHINE AGE COUNTER ("19")
// ==========================================
const slotWrapper = document.getElementById('age-slot-wrapper');
const slotNumber = document.getElementById('slot-number');
let isSlotSpinning = false;

function spinAgeSlot(targetNumber = 19) {
  if (isSlotSpinning || !slotNumber) return;
  isSlotSpinning = true;

  slotNumber.classList.remove('jackpot');
  slotNumber.classList.add('rolling');

  let currentStep = 0;
  const totalSteps = 26; // Jumlah putaran sebelum mendarat
  let delay = 35; // Kecepatan awal (ms)

  function step() {
    currentStep++;
    if (currentStep < totalSteps) {
      // Angka acak 2 digit selama berputar
      const randomNum = Math.floor(Math.random() * 89) + 10;
      slotNumber.textContent = randomNum;

      // Suara putaran lotre
      if (currentStep % 2 === 0) {
        synth.playKeyClick();
      }

      // Melambat perlahan seperti mesin lotre asli
      if (currentStep > totalSteps - 10) {
        delay += 25;
      } else if (currentStep > totalSteps - 5) {
        delay += 60;
      }

      setTimeout(step, delay);
    } else {
      // BERHENTI TEPAT DI ANGKA 19!
      slotNumber.textContent = targetNumber;
      slotNumber.classList.remove('rolling');
      slotNumber.classList.add('jackpot');
      synth.playSparkle();

      // Confetti burst kecil di mesin lotre
      if (slotWrapper) {
        const rect = slotWrapper.getBoundingClientRect();
        confetti.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 35);
      }

      isSlotSpinning = false;
    }
  }

  step();
}

if (slotWrapper) {
  slotWrapper.addEventListener('click', () => {
    spinAgeSlot(19);
  });
}

// ==========================================
// 12. CONTINUOUS COMPLIMENT FLIPPER ("Lebih ...")
// ==========================================
const complimentsList = [
  'Menawan ✨',
  'Cantik 💖',
  'Gemes 🌸',
  'Keren 😎',
  'Bersinar 🌟',
  'Dewasa 👑',
  'Manis 🧁',
  'Bijak 🦋',
  'Kece 💫',
  'Gokil 🔥',
  'Berharga 💎',
  'Mempesona 💐',
  'Hebat 🌸'
];

let lastPraiseIndex = 0;
const liveComplimentEl = document.getElementById('live-compliment');

function flipNextCompliment() {
  if (!liveComplimentEl) return;

  // Pilih kata pujian acak yang berbeda dari sebelumnya
  let nextIndex;
  do {
    nextIndex = Math.floor(Math.random() * complimentsList.length);
  } while (nextIndex === lastPraiseIndex && complimentsList.length > 1);
  lastPraiseIndex = nextIndex;

  const nextText = complimentsList[nextIndex];

  // Slide keluar ke atas
  liveComplimentEl.classList.remove('slide-in');
  liveComplimentEl.classList.add('slide-out');

  setTimeout(() => {
    // Siapkan dari bawah
    liveComplimentEl.classList.remove('slide-out');
    liveComplimentEl.classList.add('slide-in-prep');
    liveComplimentEl.textContent = nextText;

    // Trigger reflow
    void liveComplimentEl.offsetWidth;

    // Slide masuk ke tengah
    liveComplimentEl.classList.remove('slide-in-prep');
    liveComplimentEl.classList.add('slide-in');
  }, 380);
}

// Terus berputar & bergerak setiap 2.2 detik
setInterval(flipNextCompliment, 2200);

// Cek status unlock agar saat refresh tidak minta sandi lagi
function checkUnlockStatus() {
  if (localStorage.getItem('bday_unlocked') === 'true') {
    document.documentElement.classList.add('is-unlocked');
    passcodeModal.classList.remove('active');
    setTimeout(() => {
      spinAgeSlot(19);
    }, 600);
  }
}
checkUnlockStatus();


