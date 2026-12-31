import {
  loadSave,
  updateSave,
  clearCustomHero,
  resetAllSave,
  resizeImageFile,
} from '../storage.js';
import { BASE_CHARACTERS } from '../data.js';
import { playSFX, startBGM, unlockAudio } from '../audio.js';

export function renderMenu(onStartNewGame) {
  const content = document.getElementById('content');
  const bg = document.getElementById('bg-container');
  bg.className = 'bg-menu';

content.innerHTML = `
        <div class="rpg-box title-banner">
            <h1>TOUHOU TABLES</h1>
        </div>

        <div class="menu-buttons">
            <button id="btn-new-game" class="rpg-btn">NEW GAME</button>
            <button id="btn-options" class="rpg-btn">OPTIONS</button>
            <button id="btn-credits" class="rpg-btn">CREDITS</button>
        </div>

            <footer class="menu-footer">
      <p>© 2026 Nick Quinn • Touhou Project © Team Shanghai Alice / ZUN</p>
    </footer>

        <div id="modal-container"></div>`

// First tap anywhere unlocks audio on mobile browsers

  document.getElementById('btn-new-game').addEventListener('click', () => {
    unlockAudio();
    playSFX('click');
    onStartNewGame();
  });

  document.getElementById('btn-options').addEventListener('click', () => {
    unlockAudio();
    playSFX('click');
    openOptionsModal();
  });

  document.getElementById('btn-credits').addEventListener('click', () => {
    unlockAudio();
    playSFX('click');
    openCreditsModal();
  });
}

function openOptionsModal() {
  const modal = document.getElementById('modal-container');
  const save = loadSave();

  modal.innerHTML = `
    <div class="modal-backdrop">
      <div class="rpg-box modal-panel">
        <h2 class="modal-title">OPTIONS</h2>

        <div class="option-row">
          <span>BGM:</span>
          <button id="toggle-bgm" class="rpg-btn small-btn">${save.bgm ? 'ON' : 'OFF'}</button>
        </div>

        <div class="option-row">
          <span>SFX:</span>
          <button id="toggle-sfx" class="rpg-btn small-btn">${save.sfx ? 'ON' : 'OFF'}</button>
        </div>

        <hr class="rpg-divider" />

        <div class="custom-hero-box">
          <p class="gold-label">CUSTOM HERO:</p>
          <input
            id="hero-name-input"
            class="rpg-input"
            type="text"
            maxlength="16"
            placeholder="Nombre (ej. Reisen)"
          />

          <div class="hero-upload-row">
            <div id="hero-preview-slot" class="preview-frame"></div>
            <div class="upload-actions">
              <label for="png-file-input" class="rpg-btn small-btn">LOAD FILE (PNG)</label>
              <input id="png-file-input" type="file" accept="image/png" hidden />
              <button id="btn-clear-hero" class="rpg-btn small-btn">CLEAR HERO</button>
            </div>
          </div>
        </div>

        <hr class="rpg-divider" />

        <div class="modal-footer">
          <button id="btn-reset-save" class="rpg-btn danger-btn">RESET DATA</button>
          <button id="btn-close-modal" class="rpg-btn">RETURN</button>
        </div>
      </div>
    </div>
  `;

  // Helper to paint either the uploaded custom PNG or the default Reimu sprite sheet
   function refreshPreview() {
    const current = loadSave();
    const slot = document.getElementById('hero-preview-slot');

    if (current.heroCustomImage?.startsWith('data:image/png;base64,')) {
      const img = document.createElement('img');
      img.src = current.heroCustomImage;
      img.className = 'custom-sprite-img';
      img.alt = 'Hero';
      slot.replaceChildren(img);
    } else {
      const spriteDiv = document.createElement('div');
      spriteDiv.className = 'sprite-sheet pose-hero-idle';
      spriteDiv.style.backgroundImage = `url('${BASE_CHARACTERS[0].sprite}')`;
      slot.replaceChildren(spriteDiv);
    }
  }

  refreshPreview();
  document.getElementById('hero-name-input').value = save.customHeroName || '';

  // BGM Toggle
  document.getElementById('toggle-bgm').addEventListener('click', (e) => {
    const updated = updateSave({ bgm: !loadSave().bgm });
    e.target.innerHTML = updated.bgm ? 'ON' : 'OFF';
    playSFX('click');
    startBGM();
  });

  // SFX Toggle
  document.getElementById('toggle-sfx').addEventListener('click', (e) => {
    const updated = updateSave({ sfx: !loadSave().sfx });
    e.target.innerHTML = updated.sfx ? 'ON' : 'OFF';
    if (updated.sfx) playSFX('click');
  });

   // Save Custom Name as user types (keeps spaces between words!)
  document.getElementById('hero-name-input').addEventListener('input', (e) => {
    updateSave({ customHeroName: e.target.value });
  });

  document.getElementById('hero-name-input').addEventListener('change', (e) => {
    const clean = e.target.value.trim();
    e.target.value = clean;
    updateSave({ customHeroName: clean });
  });

  // Handle PNG Upload & Resize
  document.getElementById('png-file-input').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const base64 = await resizeImageFile(file);
      const currentName =
        document.getElementById('hero-name-input').value.trim() ||
        file.name.replace(/\.png$/i, '').slice(0, 16);

      updateSave({
        heroCustomImage: base64,
        customHeroName: currentName,
        heroSpriteId: 'custom',
      });
      document.getElementById('hero-name-input').value = currentName;
      playSFX('click');
      refreshPreview();
    } catch {
      alert('No se pudo cargar la imagen PNG.');
    }
  });

  // Clear Custom Hero
  document.getElementById('btn-clear-hero').addEventListener('click', () => {
    clearCustomHero();
    document.getElementById('hero-name-input').value = '';
    playSFX('click');
    refreshPreview();
  });

  // Wipe all save data
  document.getElementById('btn-reset-save').addEventListener('click', () => {
    if (confirm('¿Seguro que quieres borrar todo tu progreso y estrellas?')) {
      resetAllSave();
      playSFX('click');
      openOptionsModal();
    }
  });

  document.getElementById('btn-close-modal').addEventListener('click', () => {
    playSFX('click');
    modal.innerHTML = '';
  });
}

function openCreditsModal() {
  const modal = document.getElementById('modal-container');
  modal.innerHTML = `
    <div class="modal-backdrop">
      <div class="rpg-box modal-panel">
        <h2 class="modal-title">CREDITS ♥</h2>
        <div class="credits-scroll">
          <p><strong>TOUHOU TABLES</strong></p>
          <p>Hecho con cariño para aprender las tablas de multiplicar.</p>
          <br />
          <p><strong>Touhou Project:</strong></p>
          <p>Team Shanghai Alice / ZUN</p>
          <br />
          <p><strong>Character Sprites &amp; Danmaku:</strong></p>
          <p>
            <a class="credit-link" href="https://code-farmer.itch.io/touhou-pixe-characters" target="_blank" rel="noopener noreferrer">code-farmer</a> &amp;
            <a class="credit-link" href="https://void-dancer.itch.io/danmaku-sprite" target="_blank" rel="noopener noreferrer">void-dancer</a> (itch.io)
          </p>
          <br />
          <p><strong>Starry Night Parallax Background:</strong></p>
          <p>
            <a class="credit-link" href="https://shiroze.itch.io/starry-night-parallax-background" target="_blank" rel="noopener noreferrer">Shiroze</a> (itch.io)
          </p>
          <br />
          <p><strong>Retro Pixel Font:</strong></p>
          <p>
            <a class="credit-link" href="https://www.dafont.com/retro-pixel.font" target="_blank" rel="noopener noreferrer">Retro Pixel Font</a> • Sronstudio
          </p>
          <br />
          <p><strong>BGM (Music):</strong></p>
          <p>
            The Gensokyo That Floats in Outer Space • ZUN (Team Shanghai Alice)
          </p>
          <br />
          <p><strong>SFX (Sound Effects):</strong></p>
          <p>
            <a class="credit-link" href="https://myinstants.com" target="_blank" rel="noopener noreferrer">MyInstants.com</a>
          </p>
        </div>
        <div class="modal-footer">
          <button id="btn-close-credits" class="rpg-btn">RETURN</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('btn-close-credits').addEventListener('click', () => {
    playSFX('click');
    modal.innerHTML = '';
  });
}