// Web Audio API emergency sound synthesizer

let audioCtx: AudioContext | null = null;
let sirenOscillator: OscillatorNode | null = null;
let sirenGain: GainNode | null = null;
let sirenInterval: any = null;

export function playEmergencyAlarm(): void {
  try {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      audioCtx = new AudioContextClass();
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    stopEmergencyAlarm();

    sirenGain = audioCtx.createGain();
    sirenGain.gain.setValueAtTime(0.3, audioCtx.currentTime);
    sirenGain.connect(audioCtx.destination);

    sirenOscillator = audioCtx.createOscillator();
    sirenOscillator.type = 'sawtooth';
    sirenOscillator.frequency.setValueAtTime(650, audioCtx.currentTime);
    sirenOscillator.connect(sirenGain);
    sirenOscillator.start();

    let high = true;
    sirenInterval = setInterval(() => {
      if (sirenOscillator && audioCtx) {
        const targetFreq = high ? 950 : 650;
        sirenOscillator.frequency.exponentialRampToValueAtTime(targetFreq, audioCtx.currentTime + 0.25);
        high = !high;
      }
    }, 300);
  } catch (e) {
    console.warn('AudioContext not allowed or supported', e);
  }
}

export function playWhistleSound(): void {
  try {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(2400, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(3200, audioCtx.currentTime + 0.15);
    osc.frequency.exponentialRampToValueAtTime(2200, audioCtx.currentTime + 0.35);

    gain.gain.setValueAtTime(0.4, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.4);
  } catch (e) {
    console.warn('Whistle audio not supported', e);
  }
}

export function stopEmergencyAlarm(): void {
  if (sirenInterval) {
    clearInterval(sirenInterval);
    sirenInterval = null;
  }
  if (sirenOscillator) {
    try {
      sirenOscillator.stop();
      sirenOscillator.disconnect();
    } catch {}
    sirenOscillator = null;
  }
}
