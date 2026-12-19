export type AnimationSpeed = 'normal' | 'fast';

export interface GameSettings {
  background: 'mountains' | 'forest' | 'ocean' | 'off';
  musicVolume: number;
  sfxVolume: number;
  animationSpeed: AnimationSpeed;
  reducedMotion: boolean;
  showKeyboardHints: boolean;
}
