// Tạo âm thanh nền mưa rừng / gió đêm nhẹ bằng Web Audio API (chạy 100% local, không cần file audio ngoài).
let ctx = null;
let masterGain = null;
let running = false;
let currentLevel = 0.75; // 0..1

export function setAmbientVolume(level) {
  currentLevel = Math.min(Math.max(level, 0), 1);
  if (running && masterGain && ctx) {
    masterGain.gain.setTargetAtTime(0.18 * currentLevel, ctx.currentTime, 0.12);
  }
}

export function toggleAmbientSound() {
  if (running) {
    if (masterGain && ctx) {
      masterGain.gain.setTargetAtTime(0, ctx.currentTime, 0.35);
    }
    running = false;
    return false;
  }

  if (!ctx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    ctx = new AudioCtx();

    // Tạo tiếng ồn nâu (brown noise) lọc mềm nghe giống gió qua tán lá & mưa đêm
    const bufferSize = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 2.4;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;

    // LFO chậm làm tiếng gió lên xuống tự nhiên
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.09;
    lfoGain.gain.value = 140;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    masterGain = ctx.createGain();
    masterGain.gain.value = 0;

    noise.connect(filter);
    filter.connect(masterGain);
    masterGain.connect(ctx.destination);
    noise.start();
  }

  if (ctx.state === 'suspended') ctx.resume();
  masterGain.gain.setTargetAtTime(0.18 * currentLevel, ctx.currentTime, 0.5);
  running = true;
  return true;
}

export function isAmbientPlaying() {
  return running;
}
