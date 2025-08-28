import React, { useEffect, useRef } from 'react';

/**
 * Continuous alarm that beeps until stopped.
 * Uses Web Audio API with a clear Stop Alarm button handled by parent.
 */
const AlarmSound = ({ playing }) => {
  const ctxRef = useRef(null);
  const loopRef = useRef(null);

  useEffect(() => {
    if (!playing) {
      if (loopRef.current) clearInterval(loopRef.current);
      if (ctxRef.current && ctxRef.current.state !== 'closed') ctxRef.current.close();
      loopRef.current = null;
      ctxRef.current = null;
      return;
    }

    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    ctxRef.current = ctx;

    const beep = (freq = 880, ms = 350) => {
      if (!ctxRef.current) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.value = freq;
      osc.connect(gain);
      gain.connect(ctx.destination);
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.3, ctx.currentTime + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + ms / 1000);
      osc.start();
      osc.stop(ctx.currentTime + ms / 1000 + 0.01);
    };

    // Play pattern immediately and then repeat
    const playPattern = () => {
      beep(880, 250);
      setTimeout(() => beep(1200, 300), 350);
      setTimeout(() => beep(880, 250), 750);
    };

    playPattern();
    loopRef.current = setInterval(playPattern, 1800);

    return () => {
      if (loopRef.current) clearInterval(loopRef.current);
      if (ctxRef.current && ctxRef.current.state !== 'closed') ctxRef.current.close();
      loopRef.current = null;
      ctxRef.current = null;
    };
  }, [playing]);

  return null;
};

export default AlarmSound;
