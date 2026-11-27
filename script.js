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

// [EDIT TEKS POPUP SANDI SALAH (1x, 2x, 3x) DI SINI]
const PASSCODE_WRONG_MESSAGES = [
  '🥺 Oops! Sandi salah nih, coba tebak lagi yaa! 💖',
  '😜 Masih salah tuh! Masa lupa sama tanggal lahir sendiri? Ayo ingat-ingat!',
  '🤭 Wlee salah lagi! Clue: 8 angka tanggal-bulan-tahun lahirmu yaa ✨'
];
let wrongPasscodeCount = 0;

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
    wrongPasscodeCount = 0;
    // SUCCESS! Simpan status unlock agar tidak minta login lagi saat di-refresh
    localStorage.setItem('bday_unlocked', 'true');
    document.documentElement.classList.add('is-unlocked');
    
    passcodeError.classList.add('hidden');
    synth.playSparkle();
    mainLockIcon.textContent = '🔓';
    mainLockIcon.classList.add('unlocked');
    
    // Auto-play musik langsung saat sandi berhasil dimasukkan!
    if (typeof playTrack === 'function') {
      playTrack();
    }

    // Confetti pop around the lock
    const rect = passcodeBox.getBoundingClientRect();
    confetti.burst(rect.left + rect.width / 2, rect.top + 80, 50);

    setTimeout(() => {
      passcodeModal.classList.remove('active');
      startBalloonTransition();
    }, 600);
  } else {
    // WRONG PASSCODE (Popup berbeda sampai 3 kali)
    synth.playErrorBuzz();
    const errIdx = Math.min(wrongPasscodeCount, PASSCODE_WRONG_MESSAGES.length - 1);
    wrongPasscodeCount++;
    passcodeError.textContent = PASSCODE_WRONG_MESSAGES[errIdx];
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

  // Auto-play pemutar musik
  if (typeof playTrack === 'function') {
    playTrack();
  }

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
// 5. FLOATING CONTROLS (CONFETTI & THEME)
// ==========================================
const btnConfetti = document.getElementById('btn-confetti');

if (btnConfetti) {
  btnConfetti.addEventListener('click', (e) => {
    synth.playSparkle();
    const rect = btnConfetti.getBoundingClientRect();
    confetti.burst(rect.left + 20, rect.top, 60);
  });
}

// ==========================================
// 6. INTERACTIVE CAKE & TAP-TAP CANDLE BLOWING
// ==========================================
// [EDIT TEKS TIUP LILIN DI SINI]
const CANDLE_TAP_TARGET = 11; // Jumlah tap agar lilin padam
const CANDLE_HINT_INITIAL = 'tap lilin untuk tiup';
const CANDLE_HINT_TAPPING = 'tap tap yang kencengg';
const CANDLE_STATUS_LIT = '🔥 Lilin sedang menyala terang...';
const CANDLE_STATUS_BLOWN = '✨ Make a wish berhasil! Harapan manismu akan segera terkabul! 💖✨';

const flames = [
  document.getElementById('flame-1'),
  document.getElementById('flame-2'),
  document.getElementById('flame-3')
];
const candleTapHint = document.getElementById('candle-tap-hint');
const btnRelight = document.getElementById('btn-relight');
const wishStatus = document.getElementById('wish-status');
const cake = document.getElementById('cake');
let candlesLit = true;
let candleTapCount = 0;

function blowCandles() {
  if (!candlesLit) return;
  candlesLit = false;

  synth.playSparkle();
  synth.playFanfare();

  flames.forEach((flame) => {
    if (!flame) return;
    flame.classList.add('blown-out');

    // Spawn smoke animation
    const smoke = document.createElement('div');
    smoke.className = 'smoke';
    flame.parentElement.appendChild(smoke);
    setTimeout(() => smoke.remove(), 1800);
  });

  if (cake) {
    const cakeRect = cake.getBoundingClientRect();
    confetti.burst(cakeRect.left + cakeRect.width / 2, cakeRect.top + 30, 80);
  }

  if (wishStatus) {
    wishStatus.innerHTML = `<p class="status-text" style="color: #2b9348;">${CANDLE_STATUS_BLOWN}</p>`;
  }
  if (candleTapHint) candleTapHint.classList.add('hidden');
  if (btnRelight) btnRelight.classList.remove('hidden');
}

function relightCandles() {
  candlesLit = true;
  candleTapCount = 0;
  synth.playSparkle();
  flames.forEach((flame) => flame && flame.classList.remove('blown-out'));
  if (wishStatus) {
    wishStatus.innerHTML = `<p class="status-text">${CANDLE_STATUS_LIT}</p>`;
  }
  if (candleTapHint) {
    candleTapHint.textContent = CANDLE_HINT_INITIAL;
    candleTapHint.classList.remove('hidden', 'urgent');
  }
  if (btnRelight) btnRelight.classList.add('hidden');
}

if (btnRelight) btnRelight.addEventListener('click', relightCandles);
if (cake) {
  cake.addEventListener('click', () => {
    if (!candlesLit) return;
    candleTapCount++;

    cake.classList.add('tapped');
    flames.forEach((f) => f && f.classList.add('tapped-wobble'));
    setTimeout(() => {
      cake.classList.remove('tapped');
      flames.forEach((f) => f && f.classList.remove('tapped-wobble'));
    }, 110);

    if (candleTapCount < CANDLE_TAP_TARGET) {
      synth.playKeyClick();
      if (candleTapHint) {
        candleTapHint.textContent = CANDLE_HINT_TAPPING;
        candleTapHint.classList.add('urgent');
      }
    } else {
      blowCandles();
    }
  });
}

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
    if (letterModal) {
      letterModal.classList.remove('hidden');
      letterModal.setAttribute('aria-hidden', 'false');
    }
    if (unfoldingLetterSheet) unfoldingLetterSheet.classList.remove('folding-out');
    document.body.classList.add('modal-scroll-locked');

    // Confetti pop kecil di atas surat
    if (unfoldingLetterSheet) {
      const modalRect = unfoldingLetterSheet.getBoundingClientRect();
      confetti.burst(modalRect.left + modalRect.width / 2, modalRect.top + 60, 45);
    }
  }, 220);
}

function closeLetterModal() {
  synth.playKeyClick();
  if (unfoldingLetterSheet) unfoldingLetterSheet.classList.add('folding-out');

  setTimeout(() => {
    if (letterModal) {
      letterModal.classList.add('hidden');
      letterModal.setAttribute('aria-hidden', 'true');
    }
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
// 8. FIREBASE DATABASE & PECAHKAN BALON HARAPAN! (5 HARAPAN WAJIB)
// ===================================================================
const firebaseConfig = {
  apiKey: "AIzaSyDummyKey-hbds-first-project",
  authDomain: "hbds-first-project.firebaseapp.com",
  projectId: "hbds-first-project",
  storageBucket: "hbds-first-project.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:hbdsfirstproject"
};

let firestoreDb = null;
const WISH_LOCAL_STORAGE_KEY = 'bday_5_wishes_database';
const WISH_ARCHIVE_STORAGE_KEY = 'bday_wishes_archive_history';

// Inisialisasi Firebase Firestore jika library tersedia
try {
  if (typeof firebase !== 'undefined' && firebase.initializeApp) {
    if (!firebase.apps || !firebase.apps.length) {
      firebase.initializeApp(firebaseConfig);
    }
    firestoreDb = firebase.firestore();
  }
} catch (err) {
  console.info("Info: Firebase SDK siap digunakan.");
}

function getStoredWishes() {
  try {
    const raw = localStorage.getItem(WISH_LOCAL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveStoredWishes(wishes) {
  localStorage.setItem(WISH_LOCAL_STORAGE_KEY, JSON.stringify(wishes));
}

function archiveWishesToDatabase(wishesList) {
  if (!wishesList || wishesList.length === 0) return;

  const entry = {
    wishes: [...wishesList],
    timestamp: Date.now(),
    createdAt: new Date().toISOString(),
    dateStr: new Date().toLocaleString('id-ID')
  };

  // Simpan arsip permanen di LocalStorage browser
  try {
    const prevRaw = localStorage.getItem(WISH_ARCHIVE_STORAGE_KEY);
    const prevList = prevRaw ? JSON.parse(prevRaw) : [];
    prevList.push(entry);
    localStorage.setItem(WISH_ARCHIVE_STORAGE_KEY, JSON.stringify(prevList));
  } catch (e) {}

  // Kirim ke Firebase Firestore secara asynchronous di background
  if (firestoreDb) {
    try {
      firestoreDb.collection('wishes_sessions').add(entry).catch(err => {
        console.warn("Firestore notice:", err);
      });
    } catch (e) {
      console.warn("Firestore notice:", e);
    }
  }
}

// State untuk 5 harapan yang sedang dikumpulkan
let pendingWishes = [];
let deployedWishes = [];
let currentWishesSavedToDb = false;

const wishCountBadge = document.getElementById('wish-count-badge');
const wishStepNum = document.getElementById('wish-step-num');
const wishMessageInput = document.getElementById('wish-message-input');
const btnSaveWishItem = document.getElementById('btn-save-wish-item');
const wishesCollectedList = document.getElementById('wishes-collected-list');
const wishLaunchZone = document.getElementById('wish-launch-zone');
const btnSubmitWish = document.getElementById('btn-submit-wish');
const wishInputContainer = document.getElementById('wish-input-container');

const balloonAreaWrapper = document.getElementById('balloon-area-wrapper');
const balloonLockedMessage = document.getElementById('balloon-locked-message');
const balloonStage = document.getElementById('balloon-stage');
const popCountEl = document.getElementById('pop-count');
const toastText = document.getElementById('toast-text');
const btnResetWishes = document.getElementById('btn-reset-wishes');

function updateWishUI() {
  const count = pendingWishes.length;
  if (wishCountBadge) wishCountBadge.textContent = `${count} / 5 Harapan`;
  if (wishStepNum) wishStepNum.textContent = Math.min(count + 1, 5);

  // Update indikator bulat 1 sampai 5
  for (let i = 1; i <= 5; i++) {
    const dot = document.getElementById(`wstep-${i}`);
    if (dot) {
      if (i <= count) {
        dot.className = 'wish-step-circle filled';
      } else if (i === count + 1) {
        dot.className = 'wish-step-circle active';
      } else {
        dot.className = 'wish-step-circle';
      }
    }
  }

  // Update daftar harapan yang sudah ditulis
  if (wishesCollectedList) {
    wishesCollectedList.innerHTML = '';
    pendingWishes.forEach((wish, idx) => {
      const row = document.createElement('div');
      row.className = 'wish-item-row';
      row.innerHTML = `
        <span class="wish-item-text">✨ <strong>#${idx + 1}:</strong> ${wish}</span>
        <button type="button" class="wish-item-delete" data-index="${idx}" title="Hapus harapan ini">✕</button>
      `;
      wishesCollectedList.appendChild(row);
    });

    wishesCollectedList.querySelectorAll('.wish-item-delete').forEach(btn => {
      btn.addEventListener('click', () => {
        const delIdx = parseInt(btn.getAttribute('data-index'), 10);
        pendingWishes.splice(delIdx, 1);
        synth.playKeyClick();
        updateWishUI();
      });
    });
  }

  // JIKA SUDAH MENULISKAN 5 HARAPAN: TOMBOL TERBANGKAN BALON MUNCUL!
  if (count >= 5) {
    if (wishInputContainer) wishInputContainer.classList.add('hidden');
    if (wishLaunchZone) wishLaunchZone.classList.remove('hidden');
  } else {
    if (wishInputContainer) wishInputContainer.classList.remove('hidden');
    if (wishLaunchZone) wishLaunchZone.classList.add('hidden');
    if (wishMessageInput) {
      wishMessageInput.placeholder = `Tuliskan harapan ke-${count + 1} di sini...`;
    }
  }
}

// Simpan per item harapan (maksimal 5)
if (btnSaveWishItem) {
  btnSaveWishItem.addEventListener('click', () => {
    if (!wishMessageInput) return;
    const text = wishMessageInput.value.trim();
    if (!text) {
      synth.playErrorBuzz();
      wishMessageInput.focus();
      return;
    }

    if (pendingWishes.length < 5) {
      pendingWishes.push(text);
      wishMessageInput.value = '';
      synth.playSparkle();
      updateWishUI();
      if (pendingWishes.length < 5) {
        wishMessageInput.focus();
      }
    }
  });

  if (wishMessageInput) {
    wishMessageInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        btnSaveWishItem.click();
      }
    });
  }
}

// Tombol Terbangkan Balon Harapan (Hanya bisa diklik jika sudah 5 harapan)
if (btnSubmitWish) {
  btnSubmitWish.addEventListener('click', () => {
    if (pendingWishes.length < 5) return;

    try {
      synth.playSparkle();
      synth.playFanfare();
    } catch (e) {}

    // 1. Simpan ke database lokal SEGERA agar saat refresh tetap ada di web
    deployedWishes = [...pendingWishes];
    saveStoredWishes(deployedWishes);

    // 2. Tampilkan area balon & hilangkan notifikasi terkunci
    if (balloonAreaWrapper) balloonAreaWrapper.classList.remove('hidden');
    if (balloonLockedMessage) balloonLockedMessage.classList.add('hidden');

    // 3. Render 5 balon langsung
    render5Balloons();

    try {
      confetti.burst(window.innerWidth / 2, window.innerHeight * 0.45, 75);
    } catch (e) {}

    if (toastText) {
      toastText.innerHTML = '🎉 5 Balon Harapanmu berhasil diterbangkan ke langit! Sentuh balon untuk membaca harapanmu! 💖';
    }

    // 4. Simpan ke database permanen (Firestore + arsip lokal) di background
    if (!currentWishesSavedToDb) {
      archiveWishesToDatabase(deployedWishes);
      currentWishesSavedToDb = true;
    }
  });
}

function render5Balloons() {
  if (!balloonStage) return;
  balloonStage.innerHTML = '';

  const balloonColors = getThemeBalloons();
  const balloonIcons = ['💖', '🎈', '⭐', '🌸', '✨'];
  if (popCountEl) popCountEl.textContent = deployedWishes.length;

  deployedWishes.forEach((wishText, index) => {
    const balloon = document.createElement('div');
    balloon.className = 'balloon-item';
    balloon.style.backgroundColor = balloonColors[index % balloonColors.length];

    const leftPercent = 10 + index * 18;
    const animDelay = (index * 0.8) % 3;
    const animDuration = 5 + (index * 0.6);

    balloon.style.left = `${leftPercent}%`;
    balloon.style.animationDelay = `-${animDelay}s`;
    balloon.style.animationDuration = `${animDuration}s`;
    balloon.textContent = balloonIcons[index % balloonIcons.length];

    balloon.addEventListener('click', (e) => {
      popSingleBalloon(balloon, wishText, index + 1, e.clientX, e.clientY);
    });

    balloonStage.appendChild(balloon);
  });
}

function popSingleBalloon(balloon, wishText, wishNumber, clickX, clickY) {
  if (balloon.classList.contains('popping')) return;
  balloon.classList.add('popping');
  synth.playPop();

  confetti.burst(clickX || window.innerWidth / 2, clickY || window.innerHeight / 2, 35);

  if (toastText) {
    toastText.innerHTML = `💌 <strong>Harapan #${wishNumber}:</strong> "${wishText}" ✨`;
  }

  setTimeout(() => {
    balloon.remove();
    const remaining = balloonStage.querySelectorAll('.balloon-item').length;
    if (popCountEl) popCountEl.textContent = remaining;

    if (remaining === 0) {
      synth.playFanfare();
      confetti.burst(window.innerWidth / 2, window.innerHeight * 0.45, 75);
      if (toastText) {
        toastText.innerHTML = '🎉 Semua 5 balon harapan telah terpecahkan! Semoga setiap doa dan impianmu terkabul! 💖✨';
      }
    }
  }, 220);
}

// Reset dan tulis 5 harapan baru
if (btnResetWishes) {
  btnResetWishes.addEventListener('click', () => {
    synth.playSparkle();
    pendingWishes = [];
    deployedWishes = [];
    currentWishesSavedToDb = false;
    saveStoredWishes([]);
    if (balloonAreaWrapper) balloonAreaWrapper.classList.add('hidden');
    if (balloonLockedMessage) balloonLockedMessage.classList.remove('hidden');
    updateWishUI();
    if (toastText) toastText.textContent = 'Silakan tuliskan 5 harapan barumu di atas!';
  });
}

// Inisialisasi awal database wish saat web dibuka / di-refresh
async function initBalloonsOnLoad() {
  const stored = getStoredWishes();
  if (stored && stored.length >= 5) {
    deployedWishes = stored.slice(0, 5);
    pendingWishes = [...deployedWishes];
    currentWishesSavedToDb = true;
    updateWishUI();
    // Munculkan balon karena sudah ada 5 harapan
    if (balloonAreaWrapper) balloonAreaWrapper.classList.remove('hidden');
    if (balloonLockedMessage) balloonLockedMessage.classList.add('hidden');
    render5Balloons();
  } else {
    // Belum menuliskan 5 harapan -> Balon terkunci & tidak muncul!
    if (balloonAreaWrapper) balloonAreaWrapper.classList.add('hidden');
    if (balloonLockedMessage) balloonLockedMessage.classList.remove('hidden');
    updateWishUI();
  }
}
initBalloonsOnLoad();

// ==========================================
// 9. KADO SPESIAL POV ATAS & MINI GAME SUIT
// ==========================================
// [EDIT TEKS GAME KERTAS BATU GUNTING DI SINI]
const RPS_LOSE_TAUNTS = [
  'Wlee 😜 masa gitu aja kalah sih?!',
  'Segini doang nihh?, ezet amay'
];
const RPS_WIN_ROUND_TEXTS = [
  'OMAKK, IJIN TAMPIL KAHH??',
  'DAYUMM, ONE MORE...'
];
const RPS_FINAL_WIN_TEXT = 'HORREE MENANGG, HEBAT KAMU. SILAHKAN DIBUKAA...';

const RPS_HAND_ICONS = { kertas: '🖐️', batu: '✊', gunting: '✌️' };
const RPS_HAND_LABELS = { kertas: 'Kertas', batu: 'Batu', gunting: 'Gunting' };
const RPS_WIN_AGAINST = { kertas: 'gunting', batu: 'kertas', gunting: 'batu' };
const RPS_LOSE_AGAINST = { kertas: 'batu', batu: 'gunting', gunting: 'kertas' };

const giftTopdownIsometric = document.getElementById('gift-topdown-isometric');
const giftCardsModal = document.getElementById('gift-cards-modal');
const giftCardsScrollable = document.getElementById('gift-cards-scrollable');
const btnCloseGift = document.getElementById('btn-close-gift');

const rpsModal = document.getElementById('rps-modal');
const btnCloseRps = document.getElementById('btn-close-rps');
const rpsPopupToast = document.getElementById('rps-popup-toast');
const rpsPopupText = document.getElementById('rps-popup-text');
const rpsPlayerScoreEl = document.getElementById('rps-player-score');
const rpsBotScoreEl = document.getElementById('rps-bot-score');
const rpsPlayerHandEl = document.getElementById('rps-player-hand');
const rpsBotHandEl = document.getElementById('rps-bot-hand');
const rpsPlayerChoiceLabel = document.getElementById('rps-player-choice-label');
const rpsBotChoiceLabel = document.getElementById('rps-bot-choice-label');
const rpsCountdownDisplay = document.getElementById('rps-countdown-display');
const rpsRoundLabel = document.getElementById('rps-round-label');
const rpsChoiceBtns = document.querySelectorAll('.rps-choice-btn');
const rpsBtnStart = document.getElementById('rps-btn-start');
const rpsBtnOpenGift = document.getElementById('rps-btn-open-gift');

// Status menang disimpan di memori saja (jika web di-refresh, harus main lagi)
let hasWonRpsGame = false;
let rpsRound = 0;
let rpsPlayerScore = 0;
let rpsBotScore = 0;
let rpsCountdownTimer = null;
let rpsNextRoundTimer = null;
let rpsPhase = 'idle'; // 'idle' | 'counting' | 'awaiting_pick' | 'resolving' | 'won'
let rpsPendingChoice = null;

function clearRpsTimers() {
  if (rpsCountdownTimer) {
    clearInterval(rpsCountdownTimer);
    rpsCountdownTimer = null;
  }
  if (rpsNextRoundTimer) {
    clearTimeout(rpsNextRoundTimer);
    rpsNextRoundTimer = null;
  }
}

function showRpsPopup(message, type) {
  if (!rpsPopupToast || !rpsPopupText) return;
  rpsPopupToast.classList.remove('hidden', 'lose', 'win');
  rpsPopupToast.classList.add(type);
  rpsPopupText.textContent = message;
  // Re-trigger animation cleanly
  void rpsPopupToast.offsetWidth;
}

function hideRpsPopup() {
  if (rpsPopupToast) {
    rpsPopupToast.classList.add('hidden');
    rpsPopupToast.classList.remove('lose', 'win');
  }
}

function setRpsChoicesEnabled(enabled) {
  rpsChoiceBtns.forEach((btn) => {
    btn.disabled = !enabled;
    if (!enabled) btn.classList.remove('selected');
  });
}

function resetRpsMatch() {
  clearRpsTimers();
  rpsRound = 0;
  rpsPlayerScore = 0;
  rpsBotScore = 0;
  rpsPhase = 'idle';
  rpsPendingChoice = null;

  if (rpsPlayerScoreEl) rpsPlayerScoreEl.textContent = '0';
  if (rpsBotScoreEl) rpsBotScoreEl.textContent = '0';
  if (rpsPlayerHandEl) {
    rpsPlayerHandEl.textContent = '🤔';
    rpsPlayerHandEl.classList.remove('shake');
  }
  if (rpsBotHandEl) {
    rpsBotHandEl.textContent = '🤖';
    rpsBotHandEl.classList.remove('shake');
  }
  if (rpsPlayerChoiceLabel) rpsPlayerChoiceLabel.textContent = 'Kamu';
  if (rpsBotChoiceLabel) rpsBotChoiceLabel.textContent = 'Izul';
  if (rpsCountdownDisplay) {
    rpsCountdownDisplay.textContent = 'Siap?';
    rpsCountdownDisplay.classList.remove('counting');
  }
  if (rpsRoundLabel) rpsRoundLabel.textContent = 'Ronde 1';
  if (rpsBtnStart) rpsBtnStart.classList.remove('hidden');
  if (rpsBtnOpenGift) rpsBtnOpenGift.classList.add('hidden');
  setRpsChoicesEnabled(false);
  hideRpsPopup();
}

function openRpsModal() {
  synth.playSparkle();
  resetRpsMatch();
  if (rpsModal) {
    rpsModal.classList.remove('hidden');
    rpsModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-scroll-locked');
  }
}

function closeRpsModal() {
  clearRpsTimers();
  synth.playKeyClick();
  if (rpsModal) {
    rpsModal.classList.add('hidden');
    rpsModal.setAttribute('aria-hidden', 'true');
  }
  document.body.classList.remove('modal-scroll-locked');
}

function startRpsRound(roundNum) {
  clearRpsTimers();
  rpsRound = roundNum;
  rpsPendingChoice = null;
  rpsPhase = 'counting';

  if (rpsRoundLabel) rpsRoundLabel.textContent = `Ronde ${roundNum}`;
  if (rpsPlayerHandEl) {
    rpsPlayerHandEl.textContent = '🤔';
    rpsPlayerHandEl.classList.add('shake');
  }
  if (rpsBotHandEl) {
    rpsBotHandEl.textContent = '🤖';
    rpsBotHandEl.classList.add('shake');
  }
  if (rpsPlayerChoiceLabel) rpsPlayerChoiceLabel.textContent = 'Pilih salah satu!';
  if (rpsBotChoiceLabel) rpsBotChoiceLabel.textContent = 'Lawan bersiap...';

  setRpsChoicesEnabled(true);
  rpsChoiceBtns.forEach((btn) => btn.classList.remove('selected'));

  let count = 3;
  if (rpsCountdownDisplay) {
    rpsCountdownDisplay.textContent = String(count);
    rpsCountdownDisplay.classList.remove('counting');
    void rpsCountdownDisplay.offsetWidth;
    rpsCountdownDisplay.classList.add('counting');
  }
  synth.playKeyClick();

  rpsCountdownTimer = setInterval(() => {
    count--;
    if (count > 0) {
      if (rpsCountdownDisplay) {
        rpsCountdownDisplay.textContent = String(count);
        rpsCountdownDisplay.classList.remove('counting');
        void rpsCountdownDisplay.offsetWidth;
        rpsCountdownDisplay.classList.add('counting');
      }
      synth.playKeyClick();
    } else {
      clearInterval(rpsCountdownTimer);
      rpsCountdownTimer = null;
      if (rpsCountdownDisplay) rpsCountdownDisplay.classList.remove('counting');

      if (rpsPendingChoice) {
        resolveRpsRound(rpsPendingChoice);
      } else {
        rpsPhase = 'awaiting_pick';
        if (rpsCountdownDisplay) rpsCountdownDisplay.textContent = 'Pilih!';
      }
    }
  }, 850);
}

function resolveRpsRound(playerChoice) {
  if (rpsPhase !== 'counting' && rpsPhase !== 'awaiting_pick') return;
  rpsPhase = 'resolving';
  clearRpsTimers();
  setRpsChoicesEnabled(false);

  if (rpsPlayerHandEl) rpsPlayerHandEl.classList.remove('shake');
  if (rpsBotHandEl) rpsBotHandEl.classList.remove('shake');

  // Aturan hasil: 2 ronde awal kalah, 3 ronde berikutnya menang
  const isLoseRound = rpsRound <= 2;
  const botChoice = isLoseRound
    ? RPS_WIN_AGAINST[playerChoice]
    : RPS_LOSE_AGAINST[playerChoice];

  if (rpsPlayerHandEl) rpsPlayerHandEl.textContent = RPS_HAND_ICONS[playerChoice];
  if (rpsBotHandEl) rpsBotHandEl.textContent = RPS_HAND_ICONS[botChoice];
  if (rpsPlayerChoiceLabel) rpsPlayerChoiceLabel.textContent = RPS_HAND_LABELS[playerChoice];
  if (rpsBotChoiceLabel) rpsBotChoiceLabel.textContent = RPS_HAND_LABELS[botChoice];

  if (isLoseRound) {
    rpsBotScore++;
    if (rpsBotScoreEl) rpsBotScoreEl.textContent = String(rpsBotScore);
    if (rpsCountdownDisplay) rpsCountdownDisplay.textContent = 'Kalah! 😜';
    synth.playErrorBuzz();
    const taunt = RPS_LOSE_TAUNTS[(rpsRound - 1) % RPS_LOSE_TAUNTS.length];
    showRpsPopup(taunt, 'lose');

    rpsNextRoundTimer = setTimeout(() => {
      startRpsRound(rpsRound + 1);
    }, 1600);
  } else {
    rpsPlayerScore++;
    if (rpsPlayerScoreEl) rpsPlayerScoreEl.textContent = String(rpsPlayerScore);

    if (rpsPlayerScore >= 3) {
      hasWonRpsGame = true;
      rpsPhase = 'won';
      if (rpsCountdownDisplay) rpsCountdownDisplay.textContent = 'MENANG! 🏆';
      synth.playFanfare();
      confetti.burst(window.innerWidth / 2, window.innerHeight * 0.45, 75);
      showRpsPopup(RPS_FINAL_WIN_TEXT, 'win');
      if (rpsBtnOpenGift) rpsBtnOpenGift.classList.remove('hidden');
    } else {
      if (rpsCountdownDisplay) rpsCountdownDisplay.textContent = 'Menang! ✨';
      synth.playSparkle();
      const winMsg = RPS_WIN_ROUND_TEXTS[(rpsRound - 3) % RPS_WIN_ROUND_TEXTS.length];
      showRpsPopup(winMsg, 'win');

      rpsNextRoundTimer = setTimeout(() => {
        startRpsRound(rpsRound + 1);
      }, 1500);
    }
  }
}

if (rpsBtnStart) {
  rpsBtnStart.addEventListener('click', () => {
    rpsBtnStart.classList.add('hidden');
    hideRpsPopup();
    startRpsRound(1);
  });
}

rpsChoiceBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const choice = btn.getAttribute('data-choice');
    if (!choice) return;

    if (rpsPhase === 'counting') {
      rpsPendingChoice = choice;
      rpsChoiceBtns.forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      if (rpsPlayerHandEl) rpsPlayerHandEl.textContent = RPS_HAND_ICONS[choice];
      if (rpsPlayerChoiceLabel) rpsPlayerChoiceLabel.textContent = `${RPS_HAND_LABELS[choice]} (Siap!)`;
      synth.playKeyClick();
    } else if (rpsPhase === 'awaiting_pick') {
      rpsChoiceBtns.forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      resolveRpsRound(choice);
    }
  });
});

if (rpsBtnOpenGift) {
  rpsBtnOpenGift.addEventListener('click', () => {
    closeRpsModal();
    openGiftBoxModal();
  });
}

if (btnCloseRps) {
  btnCloseRps.addEventListener('click', closeRpsModal);
}

function openGiftBoxModal() {
  synth.playSparkle();
  synth.playFanfare();

  // Tutup kado 3D sedikit terangkat & miring terbuka sebagian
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
    // Tutup kado 3D kembali menutup rapat
    if (giftTopdownIsometric) giftTopdownIsometric.classList.remove('opened');
  }, 380);
}

if (giftTopdownIsometric) {
  giftTopdownIsometric.addEventListener('click', () => {
    if (hasWonRpsGame) {
      openGiftBoxModal();
    } else {
      openRpsModal();
    }
  });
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
    title: "Serta Mulia",
    artist: "Sal Priadi",
    cover: "Sal Priadi - Serta Mulia.jpg",
    src: "Sal Priadi - Serta Mulia.mp3"
  },
  {
    title: "About You",
    artist: "The 1975",
    cover: "The 1975 - About You.jpg",
    src: "The 1975 - About You.mp3"
  },
  {
    title: "Ada titik-titik di ujung doa",
    artist: "Sal Priadi",
    cover: "Sal Priadi - Ada titik-titik di ujung doa.jpg",
    src: "Sal Priadi - Ada titik-titik di ujung doa.mp3"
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
  if (liquidTotalTime) liquidTotalTime.textContent = '00:00';
}

function playTrack() {
  audioPlayer.play().then(() => {
    synth.stopBGM();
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
    // Jika masih ada wish yang baru ditulis dan belum sempat tersimpan ke DB, simpan dulu
    if (!currentWishesSavedToDb && pendingWishes.length > 0) {
      archiveWishesToDatabase(pendingWishes);
      currentWishesSavedToDb = true;
    }
    // Hapus status login & tampilan wish sesi web saat ini
    // (wish sebelumnya tetap tersimpan aman di database & user harus mengisi wish baru lagi nanti)
    localStorage.removeItem('bday_unlocked');
    localStorage.removeItem(WISH_LOCAL_STORAGE_KEY);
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
  'Cantik 💖',
  'Keren 😎',
  'Bersinar 🌟',
  'Dewasa 👑',
  'Bijak 🦋',
  'Baik 💎',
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

    // Otomatis putar musik pada sentuhan/interaksi pertama saat refresh
    const startMusicOnFirstInteraction = () => {
      if (!isAudioPlaying) {
        playTrack();
      }
    };
    window.addEventListener('click', startMusicOnFirstInteraction, { once: true });
    window.addEventListener('touchstart', startMusicOnFirstInteraction, { once: true });
  }
}
checkUnlockStatus();


