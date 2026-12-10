import { useCallback, useRef } from 'react';
import { useSettings } from '@/contexts/SettingsContext';

// Simple sound effects using Web Audio API - no external dependencies
export const useSoundEffects = () => {
  const audioContextRef = useRef<AudioContext | null>(null);
  const { settings } = useSettings();

  const getAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext!)();
    }
    return audioContextRef.current;
  }, []);

  // Play a success/correct sound (ascending tone)
  const playCorrect = useCallback(() => {
    if (!settings.soundEnabled) return;
    try {
      const ctx = getAudioContext();
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(440, ctx.currentTime); // A4
      oscillator.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.1); // A5

      gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);

      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + 0.15);
    } catch (e) {
      console.log('Sound playback failed:', e);
    }
  }, [getAudioContext, settings.soundEnabled]);

  // Play an incorrect sound (descending tone)
  const playIncorrect = useCallback(() => {
    if (!settings.soundEnabled) return;
    try {
      const ctx = getAudioContext();
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(330, ctx.currentTime); // E4
      oscillator.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.15); // A3

      gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);

      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + 0.2);
    } catch (e) {
      console.log('Sound playback failed:', e);
    }
  }, [getAudioContext, settings.soundEnabled]);

  // Play a tap/click sound
  const playTap = useCallback(() => {
    if (!settings.soundEnabled) return;
    try {
      const ctx = getAudioContext();
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(600, ctx.currentTime);

      gainNode.gain.setValueAtTime(0.15, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);

      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + 0.05);
    } catch (e) {
      console.log('Sound playback failed:', e);
    }
  }, [getAudioContext, settings.soundEnabled]);

  // Play chip sound (higher pitched click)
  const playChip = useCallback(() => {
    if (!settings.soundEnabled) return;
    try {
      const ctx = getAudioContext();
      
      // Create a short noise burst for chip sound
      const bufferSize = ctx.sampleRate * 0.03; // 30ms
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.2));
      }
      
      const source = ctx.createBufferSource();
      const gainNode = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      
      source.buffer = buffer;
      filter.type = 'highpass';
      filter.frequency.value = 2000;
      
      source.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      gainNode.gain.setValueAtTime(0.2, ctx.currentTime);
      
      source.start(ctx.currentTime);
    } catch (e) {
      console.log('Sound playback failed:', e);
    }
  }, [getAudioContext, settings.soundEnabled]);

  // Play streak sound (ascending arpeggio based on streak level)
  const playStreak = useCallback((streakCount: number) => {
    if (!settings.soundEnabled) return;
    try {
      const ctx = getAudioContext();
      
      // Base frequency increases with streak
      const baseFreq = 440 + (streakCount * 50);
      const notes = [1, 1.25, 1.5]; // Major chord intervals
      
      notes.forEach((mult, i) => {
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        oscillator.type = 'sine';
        const startTime = ctx.currentTime + (i * 0.08);
        oscillator.frequency.setValueAtTime(baseFreq * mult, startTime);

        gainNode.gain.setValueAtTime(0, startTime);
        gainNode.gain.linearRampToValueAtTime(0.25, startTime + 0.02);
        gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.25);

        oscillator.start(startTime);
        oscillator.stop(startTime + 0.25);
      });
    } catch (e) {
      console.log('Sound playback failed:', e);
    }
  }, [getAudioContext, settings.soundEnabled]);

  return {
    playCorrect,
    playIncorrect,
    playTap,
    playChip,
    playStreak,
  };
};
