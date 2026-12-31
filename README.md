# ⛩️ TOUHOU TABLES

A lightweight, mobile-friendly JRPG danmaku battle game built in Spanish to help kids master the multiplication tables (`0` through `10` + Shuffle mode) through turn-based bullet-hell duels.

Built with **Vanilla JavaScript (ES6 Modules)**, **CSS3 GPU-accelerated animations**, and **Webpack**, applying modular DOM architecture from **The Odin Project**.

---

## ✨ Features

* **Turn-Based Danmaku Duels:**
  * **Rock-Paper-Scissors Turn Clash:** Determines whether the player attacks or defends each turn.
  * **Dynamic Parallax Sky:** A 4-layer starry night background scrolls right when the hero attacks, scrolls left when the foe attacks, and pauses during decision or pause states.
  * **Dodge & Fire Mechanics:** Answering right while attacking launches character-specific danmaku projectiles; answering right while defending triggers a random vertical dodge (`up` or `down`) to evade incoming bullets.
* **Spaced-Repetition Multiplication Queue:**
  * Covers tables **`0` through `10`** (`×1` to `×10`) plus a **`Shuffle`** mode.
  * Escalating `1000 HP` combo damage ensures all 10 multiplications in a stage are mastered before defeating the rival.
  * **Missed questions repeat later** in the battle queue rather than being skipped, reinforcing memory without stressful timers.
* **Custom Hero & Persistent Save (`localStorage`):**
  * Upload any custom character image (`.png` / `.webp` / `.jpg`) and set a custom hero name—automatically resized via HTML5 `<canvas>` to stay fast and lightweight on mobile devices.
  * Tracks earned table stars, BGM/SFX toggles, and includes options to reset the custom hero or wipe save data.
* **11 Playable Touhou Characters & Signature Attacks:**
  * Includes Reimu, Marisa, Rumia, Daiyousei, Cirno, Hong Meiling, Koakuma, Patchouli, Sakuya, Remilia, and Flandre—each with animated sprite poses, Spanish character bios, and unique danmaku projectiles.

---

## 🛠️ Tech Stack

* **HTML5 & CSS3** (Custom pixel framing, `steps()` sprite sheet animations, responsive mobile-first grids)
* **JavaScript (ES6+)** (Modular component architecture, `localStorage` persistence, `<canvas>` image processing)
* **Webpack 5** (`html-webpack-plugin`, `style-loader`, `css-loader`, `asset/resource`)

## 🖊 Credits

* **Touhou Project:** Team Shanghai Alice / ZUN
* **Character Sprites & Danmaku Sheets:** Touhou Pixel Mini Pack (itch.io) ([code-farmer](https://code-farmer.itch.io/touhou-pixe-characters), [void-dancer](https://void-dancer.itch.io/danmaku-sprite))
* **Starry Night Parallax Background:** [Shiroze](https://shiroze.itch.io/starry-night-parallax-background) (itch.io)
* **[Retro Pixel Font](https://www.dafont.com/retro-pixel.font) & Audio SFX:** Community Creators (Sronstudio, MyInstants)
