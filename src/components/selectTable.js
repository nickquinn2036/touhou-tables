import { loadSave } from '../storage.js';
import { playSFX } from '../audio.js';

export function mountTableSelector(container, onSelectTable) {
  const save = loadSave();
  let selectedTable = 1; // Default selected table

  // Order matching your blueprint: 1-10, then 0, then Shuffle ('random')
  const tables = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 0, 'random'];

  container.innerHTML = `
    <div class="rpg-box table-panel">
      <div id="table-grid" class="table-grid"></div>
      <p class="table-legend">ELIGE UNA TABLA DE MULTIPLICAR</p>
    </div>
  `;

  const grid = container.querySelector('#table-grid');

  tables.forEach((tbl) => {
    const btn = document.createElement('button');
    btn.className = 'rpg-btn table-cell';
    if (tbl === selectedTable) btn.classList.add('selected');

    const label = tbl === 'random' ? '🔀' : String(tbl);
    const beaten = save.beatenTables.includes(tbl);
    btn.textContent = beaten ? `${label}★` : label;

    if (tbl === 0) btn.classList.add('cell-zero');
    if (tbl === 'random') btn.classList.add('cell-shuffle');

    btn.addEventListener('click', () => {
      playSFX('click');
      selectedTable = tbl;
      grid.querySelectorAll('.table-cell').forEach((el) => el.classList.remove('selected'));
      btn.classList.add('selected');
      onSelectTable(selectedTable);
    });

    grid.appendChild(btn);
  });

  // Notify parent of initial default selection
  onSelectTable(selectedTable);
}
