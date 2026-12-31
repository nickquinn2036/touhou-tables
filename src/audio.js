import { ASSETS } from './data.js'
import { loadSave } from './storage.js'

// looping BGM

const bgm = new Audio(ASSETS.sounds.bgm)
bgm.loop = true
bgm.volume = 0.55

const sfxBank = {
    shoot: new Audio(ASSETS.sounds.shoot),
    dodge: new Audio(ASSETS.sounds.dodge),
    click: new Audio(ASSETS.sounds.click),
    pause: new Audio(ASSETS.sounds.pause),
    bossDefeated: new Audio(ASSETS.sounds.bossDefeated),
    playerDefeated: new Audio(ASSETS.sounds.playerDefeated),
}

Object.values(sfxBank).forEach((sound) => {
    sound.volume = 0.40
})

export function playSFX(name) {
    const { sfx } = loadSave()
    if (!sfx || !sfxBank[name]) return

    const sound = sfxBank[name]
    sound.currentTime = 0
    sound.play().catch(() => {})
}

export function startBGM() {
    const { bgm: bgmEnabled } = loadSave()
    if (!bgmEnabled) {
        bgm.pause()
        return
    }
    bgm.play().catch(() => {})
}

export function pauseBGM(){
    bgm.pause()
}

// Auto-pause music when focus is lost

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        bgm.pause()
    } else {
        startBGM()
    }
})

// Attempt to fix mobile compatibility

let audioUnlocked = false;

export function unlockAudio() {
  if (!audioUnlocked) {
    audioUnlocked = true;
    Object.values(sfxBank).forEach((sound) => {
      sound.muted = true;
      sound.play()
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
  startBGM();
}
