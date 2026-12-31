# ⛩️ TOUHOU TABLES — Development Roadmap

A lightweight, mobile-friendly JRPG multiplication game built with Vanilla JS, CSS animations, and `localStorage` (following The Odin Project's modular DOM architecture).

---

## 📁 Phase 0: Project Setup & Assets
- [ ] Initialize project structure (`index.html`, `style.css`, `src/` modules, `assets/`).
- [ ] Organize `assets/` folders:
  - [ ] `assets/sprites/` (Touhou characters, default player sprite, danmaku bullets, RPS icons)
  - [ ] `assets/backgrounds/` (Starry menu background, duel arena background)
  - [ ] `assets/sounds/` (`bgm.mp3`, `shoot.wav`, `dodge.wav`, `hit.wav`, `select.wav`)
  - [ ] `assets/fonts/` (Local retro pixel font, e.g., *Press Start 2P*)
- [ ] Set up `src/data.js` containing the rival roster array (`id`, `name`, `sprite`, `description` in Spanish) and asset paths.

---

## 💾 Phase 1: Save System & Audio Manager (`storage.js` & `audio.js`)
- [ ] **Save Data (`localStorage`):**
  - [ ] Create default state object: `{ heroName: "Reimu", heroSprite: null, bgm: true, sfx: true, beatenTables: [] }`.
  - [ ] Write `loadSave()` and `updateSave(newData)` helper functions.
  - [ ] Write `clearHero()` (resets custom name/PNG back to default) and `clearAllSave()` (wipes progress with confirmation).
- [ ] **Mobile-Safe Image Uploader:**
  - [ ] Handle both image URL input and local PNG `<input type="file">`.
  - [ ] Resize uploaded PNGs onto a `128x128` offscreen `<canvas>` before converting to Base64 (`toDataURL`) so `localStorage` stays tiny and fast.
- [ ] **Audio Controller (`audio.js`):**
  - [ ] Build `playSFX(soundName)` that only plays if `save.sfx === true`.
  - [ ] Build `toggleBGM()` with loop enabled, respecting `save.bgm` and pausing automatically on `visibilitychange` (tab switch/phone lock).

---

## 🧮 Phase 2: Multiplication & Trap Generator (`questions.js`)
- [ ] Create `generateQuestion(tableMode)`:
  - [ ] If `tableMode` is `1`–`9`, pick a random multiplier from `1` to `10` (e.g., `2 × 8`).
  - [ ] If `tableMode` is `"random"`, pick two random numbers from `1` to `9` (or `1` to `10`).
- [ ] Generate **3 multiple-choice options** (1 right + 2 clever distractors):
  - [ ] Distractor 1: Off by one step in the table (e.g., `16 ± 2` → `14` or `18`).
  - [ ] Distractor 2: Common kid mistake (e.g., adding `2 + 8 = 10` or off by `±1`).
  - [ ] Ensure all 3 options are unique positive numbers and shuffle their order.

---

## 🎨 Phase 3: Core CSS & Retro UI Shell (`style.css`)
- [ ] **Theme & Framing:**
  - [ ] Crimson/deep-brown boxes (`#4a1218`) with golden pixel borders (`border: 4px double #ffd700`) and padded gold title text.
  - [ ] Add `image-rendering: pixelated;` for all sprites and `touch-action: manipulation;` for snappy mobile taps.
- [ ] **4-State Starry Background:**
  - [ ] `.bg-menu`: Slow drift to the right (`30s linear infinite`).
  - [ ] `.bg-neutral`: Paused (`animation-play-state: paused`).
  - [ ] `.bg-attack-right`: Fast scroll right (`4s linear infinite`).
  - [ ] `.bg-attack-left`: Fast scroll left (`4s linear infinite`).
- [ ] **Battle Animations (GPU-Accelerated `transform` & `opacity`):**
  - [ ] `!` Turn indicator: 5-second pixel blink (`steps(2)`) ending at `opacity: 0`.
  - [ ] Dodge Up / Dodge Down: Smooth vertical `translateY` shift (`-45px` or `+45px`).
  - [ ] Damage Flicker: Rapid `opacity` flash (`0.4s`) on hit.
  - [ ] Scene Fade: Smooth `opacity` crossfade from starry menu sky to duel background.

---

## 🖥️ Phase 4: Menu & Selection Screens (`menu.js`, `selectRival.js`, `selectTable.js`)
- [ ] **Main Menu (`menu.js`):**
  - [ ] Render `TOUHOU TABLES` golden-framed title box.
  - [ ] Render `NEW GAME`, `OPTIONS`, and `CREDITS` buttons.
  - [ ] **Options Modal:** BGM `ON/OFF`, SFX `ON/OFF`, Custom Hero Name + PNG Upload/URL + `CLEAR HERO`, and `RESET PROGRESS`.
  - [ ] **Credits Modal:** Credit itch.io pixel artists, Team Shanghai Alice / ZUN, and audio sources.
- [ ] **Rival Selection (`selectRival.js`):**
  - [ ] Render responsive grid of Touhou sprites + names (plus `?` Random Rival card).
  - [ ] On click, display **Rival Dossier View**: Sprite on the left, Name on top-right, Spanish description box on the right, and `RETURN` / `START` buttons below.
- [ ] **Table Selection (`selectTable.js`):**
  - [ ] Display *"Elige una tabla para aprender"* legend.
  - [ ] Render `1` to `9` + `?` (Random) golden-framed grid, showing earned star badges from `localStorage`.

---

## ⚔️ Phase 5: The Battle Arena (`battle.js`)
- [ ] **Arena Setup & Pause System:**
  - [ ] Fade in duel background; render custom hero on left, chosen rival on right, and HP bars for both.
  - [ ] Add top-corner `PAUSE` button that freezes background/BGM and opens `RESUME` / `QUIT TO MENU` modal.
- [ ] **RPS Turn Phase:**
  - [ ] Set background to `.bg-neutral`.
  - [ ] Present 3 RPS buttons (`Piedra`, `Papel`, `Tijera`), reveal rival's pick, and determine attacker.
- [ ] **Player Attack Phase (Player Wins RPS):**
  - [ ] Show flickering `!` over Hero (5s) + set background to `.bg-attack-right`.
  - [ ] Show math question + 3 answer buttons.
  - [ ] **Correct:** Hero fires danmaku → hits Rival → Rival flickers & loses HP.
  - [ ] **Wrong:** Attack fizzles/misses, briefly show the correct answer so she learns it.
- [ ] **Rival Attack Phase (Rival Wins RPS):**
  - [ ] Show flickering `!` over Rival (5s) + set background to `.bg-attack-left`.
  - [ ] Launch danmaku toward Hero + show math question + 3 answer buttons.
  - [ ] **Correct:** Hero dodges up or down randomly; danmaku passes harmlessly off-screen.
  - [ ] **Wrong:** Danmaku hits Hero and disappears → Hero flickers & loses HP → briefly show correct answer.
- [ ] **Victory / Defeat End Screen:**
  - [ ] If Rival HP hits `0`: Play victory sound, save star badge for that table in `localStorage`, and offer `NEXT TABLE` or `MAIN MENU`.
  - [ ] If Hero HP hits `0`: Show encouraging *"¡Inténtalo de nuevo!"* screen with `RETRY` or `MAIN MENU`.

---

## 📱 Phase 6: Mobile Polish & Testing
- [ ] Test layout on narrow phone viewports (`360px`–`414px` width) in browser DevTools.
- [ ] Verify uploading a heavy phone screenshot resizes cleanly without crashing `localStorage`.
- [ ] Playtest full loop with your sister on a real phone to fine-tune HP amounts and text readability.

