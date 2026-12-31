import { getRoster } from '../data.js';
import { loadSave, updateSave } from '../storage.js';
import { playSFX } from '../audio.js';
import { mountTableSelector } from './selectTable.js';

export function renderSetupScreen({ onBackToMenu, onStartBattle }) {
  const content = document.getElementById('content');
  const roster = getRoster();
  const save = loadSave();

  let selectedHero = roster.find((c) => c.id === save.heroSpriteId) || roster[0];
  let selectedFoe = roster.find((c) => c.id === 'rumia') || roster[1] || roster[0];
  let selectedTable = 1;

  content.innerHTML = `
    <div class="setup-layout">
      <!-- LEFT: HERO GRID -->
      <div class="rpg-box char-column">
        <div class="col-header">
          <span>HERO</span>
          <button id="btn-hero-info" class="rpg-btn tiny-btn">INFO</button>
        </div>
        <div id="hero-grid" class="char-grid"></div>
        <p id="hero-selected-name" class="selected-name"></p>
      </div>

      <!-- CENTER: TABLE GRID + START/RETURN -->
      <div class="center-column">
        <div id="table-slot"></div>
        <div class="setup-actions">
          <button id="btn-setup-return" class="rpg-btn">RETURN</button>
          <button id="btn-setup-start" class="rpg-btn start-btn">START</button>
        </div>
      </div>

      <!-- RIGHT: FOE GRID -->
      <div class="rpg-box char-column">
        <div class="col-header">
          <span>FOE</span>
          <button id="btn-foe-info" class="rpg-btn tiny-btn">INFO</button>
        </div>
        <div id="foe-grid" class="char-grid"></div>
        <p id="foe-selected-name" class="selected-name"></p>
      </div>
    </div>

    <div id="bio-modal-slot"></div>
  `;

  function createSpriteElement(char, poseClass) {
    if (char.isCustom) {
      const img = document.createElement('img');
      img.src = char.sprite;
      img.alt = char.name;
      img.className = 'custom-sprite-img';
      return img;
    }
    const div = document.createElement('div');
    div.className = `sprite-sheet ${poseClass}`;
    div.style.backgroundImage = `url('${char.sprite}')`;
    return div;
  }

  function renderGrid(gridEl, currentChar, poseClass, onPick) {
    gridEl.innerHTML = '';
    roster.forEach((char) => {
      const card = document.createElement('button');
      card.className = 'char-tile';
      if (char.id === currentChar.id) card.classList.add('selected');

      card.appendChild(createSpriteElement(char, poseClass));

      card.addEventListener('click', () => {
        playSFX('click');
        onPick(char);
      });

      gridEl.appendChild(card);
    });
  }

  function refreshColumns() {
    document.getElementById('hero-selected-name').textContent = selectedHero.name;
    document.getElementById('foe-selected-name').textContent = selectedFoe.name;

    renderGrid(document.getElementById('hero-grid'), selectedHero, 'pose-hero-idle', (char) => {
      selectedHero = char;
      updateSave({ heroSpriteId: char.id });
      refreshColumns();
    });

    renderGrid(document.getElementById('foe-grid'), selectedFoe, 'pose-foe-idle', (char) => {
      selectedFoe = char;
      refreshColumns();
    });
  }

  // Screen 1.5: Character Dossier Modal from your blueprint
  function openBioModal(char, poseClass) {
    const slot = document.getElementById('bio-modal-slot');
    slot.innerHTML = `
      <div class="modal-backdrop">
        <div class="rpg-box bio-card">
          <div class="bio-left">
            <div id="bio-sprite-box" class="preview-frame"></div>
            <p id="bio-char-name" class="gold-label"></p>
          </div>
          <div class="bio-right">
            <p id="bio-char-desc"></p>
          </div>
          <button id="btn-close-bio" class="rpg-btn small-btn bio-close">RETURN</button>
        </div>
      </div>
    `;

    document.getElementById('bio-sprite-box').appendChild(createSpriteElement(char, poseClass));
    document.getElementById('bio-char-name').textContent = char.name;
    document.getElementById('bio-char-desc').textContent = char.description;

    document.getElementById('btn-close-bio').addEventListener('click', () => {
      playSFX('click');
      slot.innerHTML = '';
    });
  }

  refreshColumns();

  mountTableSelector(document.getElementById('table-slot'), (tbl) => {
    selectedTable = tbl;
  });

  document.getElementById('btn-hero-info').addEventListener('click', () => {
    playSFX('click');
    openBioModal(selectedHero, 'pose-front');
  });

  document.getElementById('btn-foe-info').addEventListener('click', () => {
    playSFX('click');
    openBioModal(selectedFoe, 'pose-front');
  });

  document.getElementById('btn-setup-return').addEventListener('click', () => {
    playSFX('click');
    onBackToMenu();
  });

  document.getElementById('btn-setup-start').addEventListener('click', () => {
    playSFX('click');
    onStartBattle({
      hero: selectedHero,
      foe: selectedFoe,
      tableMode: selectedTable,
    });
  });
}