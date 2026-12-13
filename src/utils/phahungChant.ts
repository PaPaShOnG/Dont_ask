/**
 * Phahung Backup Sound Engine
 * Plays the authentic Phahung (ชัยมงคลคาถา พาหุงฯ) monastic chant recording
 * continuously in the background from app startup / page refresh.
 */

const PHAHUNG_AUDIO_SRC = '/assets/aistudio/25______________________82efcef9.mp3';

class PhahungChantEngine {
  private audio: HTMLAudioElement | null = null;
  private startPromise: Promise<boolean> | null = null;

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') {
      return null;
    }

    if (!this.audio) {
      const audio = new Audio(PHAHUNG_AUDIO_SRC);
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = 0.65;
      audio.setAttribute('playsinline', 'true');
      this.audio = audio;
    }

    return this.audio;
  }

  public isRunning(): boolean {
    return this.audio !== null && !this.audio.paused && !this.audio.ended;
  }

  public async start(): Promise<boolean> {
    const audio = this.ensureAudio();
    if (!audio) return false;

    if (!audio.paused && !audio.ended) {
      return true;
    }

    if (this.startPromise) {
      return this.startPromise;
    }

    this.startPromise = audio
      .play()
      .then(() => true)
      .catch(() => false)
      .finally(() => {
        this.startPromise = null;
      });

    return this.startPromise;
  }

  public stop(): void {
    if (!this.audio) return;
    try {
      this.audio.pause();
    } catch {
      // Ignore pause errors
    }
  }
}

export const phahungChant = new PhahungChantEngine();
