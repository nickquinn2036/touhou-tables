import { ASSETS } from './data.js';
import { loadSave } from './storage.js';

// Looping BGM
const bgm = new Audio(ASSETS.sounds.bgm);
bgm.loop = true;
bgm.volume = 0.55;
bgm.preload = 'auto';

let bgmPausedManually = false;

const sfxBank = {
  shoot: new Audio(ASSETS.sounds.shoot),
  dodge: new Audio(ASSETS.sounds.dodge),
  click: new Audio(ASSETS.sounds.click),
  pause: new Audio(ASSETS.sounds.pause),
  bossDefeated: new Audio(ASSETS.sounds.bossDefeated),
  playerDefeated: new Audio(ASSETS.sounds.playerDefeated),
};

const sfxVolumes = {
  shoot: 0.15,
  dodge: 0.4,
  click: 0.4,
  pause: 0.4,
  bossDefeated: 0.18,
  playerDefeated: 0.3,
};

Object.entries(sfxBank).forEach(([name, sound]) => {
  sound.volume = sfxVolumes[name] ?? 0.4;
});

export function playSFX(name) {
  const { sfx } = loadSave();
  if (!sfx || !sfxBank[name]) return;

  // Clone node so rapid clicks/shots don't cut off previous sounds
  const sound = sfxBank[name].cloneNode();
  sound.volume = sfxVolumes[name] ?? 0.4;
  sound.play().catch(() => {});
}

export function startBGM() {
  bgmPausedManually = false;
  const { bgm: bgmEnabled } = loadSave();
  if (!bgmEnabled) {
    bgm.pause();
    return;
  }
  bgm.play().catch(() => {});
}

export function pauseBGM() {
  bgmPausedManually = true;
  bgm.pause();
}

// Auto-pause music when tab loses focus (and only resume if not manually paused)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    bgm.pause();
  } else if (!bgmPausedManually) {
    startBGM();
  }
});

// Mobile browser audio unlock
let audioUnlocked = false;

export function unlockAudio() {
  if (!bgmPausedManually) {
    startBGM();
  }
  if (!audioUnlocked) {
    audioUnlocked = true;
    Object.values(sfxBank).forEach((sound) => {
      sound.muted = true;
      sound
        .play()
        .then(() => {
          sound.pause();
          sound.currentTime = 0;
          sound.muted = false;
        })
        .catch(() => {
          sound.muted = false;
        });
    });
  }
}
