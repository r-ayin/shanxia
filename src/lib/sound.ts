export function createAmbientEngine() {
  let context: AudioContext | null = null;
  let master: GainNode | null = null;
  let main: OscillatorNode | null = null;
  let poem: OscillatorNode | null = null;
  let painting: OscillatorNode | null = null;
  let mainGain: GainNode | null = null;
  let poemGain: GainNode | null = null;
  let paintingGain: GainNode | null = null;
  let currentProgress = 0;

  const ensure = () => {
    if (context) return;
    try {
      context = new AudioContext();
    } catch {
      return;
    }
    master = context.createGain();
    master.gain.value = 0;
    master.connect(context.destination);

    main = context.createOscillator();
    poem = context.createOscillator();
    painting = context.createOscillator();
    main.type = 'sine';
    poem.type = 'triangle';
    painting.type = 'sawtooth';
    main.frequency.value = 74;
    poem.frequency.value = 110;
    painting.frequency.value = 55;

    mainGain = context.createGain();
    poemGain = context.createGain();
    paintingGain = context.createGain();
    mainGain.gain.value = 0;
    poemGain.gain.value = 0;
    paintingGain.gain.value = 0;

    main.connect(mainGain).connect(master);
    poem.connect(poemGain).connect(master);
    painting.connect(paintingGain).connect(master);
    main.start();
    poem.start();
    painting.start();
  };

  const setScene = (progress: number) => {
    currentProgress = progress;
    if (!context || !mainGain || !poemGain || !paintingGain) return;
    const now = context.currentTime;
    mainGain.gain.linearRampToValueAtTime(0.035 * (1 - Math.min(1, progress * 1.7)), now + 0.2);
    poemGain.gain.linearRampToValueAtTime(0.025 * smooth(progress, 0.28, 0.7), now + 0.2);
    paintingGain.gain.linearRampToValueAtTime(0.018 * smooth(progress, 0.56, 1), now + 0.2);
  };

  return {
    start() {
      ensure();
      if (!context || !master) return;
      void context.resume();
      master.gain.linearRampToValueAtTime(0.55, context.currentTime + 0.55);
      setScene(currentProgress);
    },
    stop() {
      if (!context || !master) return;
      master.gain.linearRampToValueAtTime(0, context.currentTime + 0.35);
    },
    setScene,
    destroy() {
      if (!context) return;
      try {
        main?.stop();
        poem?.stop();
        painting?.stop();
      } catch { /* already stopped */ }
      void context.close();
      context = null;
      master = null;
      main = null;
      poem = null;
      painting = null;
      mainGain = null;
      poemGain = null;
      paintingGain = null;
    },
  };
}

function smooth(value: number, start: number, end: number) {
  const t = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return t * t * (3 - 2 * t);
}
