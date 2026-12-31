import { ASSETS } from '../data.js';
import {
  createTableQueue,
  calculatePlayerDamage,
  calculateEnemyDamage,
} from '../questions.js';
import { markTableBeaten } from '../storage.js';
import { playSFX, startBGM, pauseBGM } from '../audio.js';

export function renderBattleScreen({ hero, foe, tableMode, onExitToMenu }) {
  const content = document.getElementById('content');
  const bg = document.getElementById('bg-container');
  bg.className = 'bg-neutral';

  // Battle State
  const queue = createTableQueue(tableMode);
  let heroHP = 1000;
  let foeHP = 1000;
  let correctCount = 0;
  let errorCount = 0;
  let isPaused = false;
  let isBusy = false;

  content.innerHTML = `
    <div class="battle-screen">
      <!-- TOP HUD: HP BARS + PAUSE -->
      <div class="rpg-box battle-hud">
        <div class="hud-side">
          <div class="hud-names">
            <span id="hud-hero-name"></span>
            <span id="hud-hero-hp">1000/1000</span>
          </div>
          <div class="hp-track"><div id="bar-hero" class="hp-fill"></div></div>
        </div>

        <div class="hud-center">
          <span class="vs-badge">VS</span>
          <button id="btn-pause" class="rpg-btn pause-btn">PAUSE</button>
        </div>

        <div class="hud-side">
          <div class="hud-names">
            <span id="hud-foe-name"></span>
            <span id="hud-foe-hp">1000/1000</span>
          </div>
          <div class="hp-track"><div id="bar-foe" class="hp-fill"></div></div>
        </div>
      </div>

      <!-- CENTER ARENA -->
      <div id="arena" class="battle-arena">
        <div id="banner-box" class="rpg-box battle-banner">¡Prepárate para el duelo!</div>

        <div class="fighters-row">
          <div id="hero-wrap" class="fighter-wrapper">
            <div id="alert-hero" class="turn-alert">!</div>
            <div id="sprite-hero"></div>
          </div>

          <div id="foe-wrap" class="fighter-wrapper">
            <div id="alert-foe" class="turn-alert">!</div>
            <div id="sprite-foe"></div>
          </div>
        </div>
      </div>

      <!-- BOTTOM CONTROLS (RPS OR 3 MATH BUTTONS) -->
      <div id="controls-box" class="rpg-box battle-controls"></div>
    </div>

    <div id="battle-modal-slot"></div>
  `;

  // Safely set names via textContent
  document.getElementById('hud-hero-name').textContent = hero.name;
  document.getElementById('hud-foe-name').textContent = foe.name;

  // Render Hero & Foe sprites
  const heroSlot = document.getElementById('sprite-hero');
  const foeSlot = document.getElementById('sprite-foe');

  function setFighterPose(slot, char, poseClass) {
    if (char.isCustom) {
      slot.innerHTML = `<img src="${char.sprite}" class="custom-sprite-img battle-scale" alt="" />`;
    } else {
      slot.innerHTML = `<div class="sprite-sheet ${poseClass} battle-scale" style="background-image: url('${char.sprite}')"></div>`;
    }
  }

  setFighterPose(heroSlot, hero, 'pose-hero-idle');
  setFighterPose(foeSlot, foe, 'pose-foe-idle');

  const banner = document.getElementById('banner-box');
  const controls = document.getElementById('controls-box');
  const arena = document.getElementById('arena');

  function updateHPBars() {
    const heroPct = Math.max(0, (heroHP / 1000) * 100);
    const foePct = Math.max(0, (foeHP / 1000) * 100);

    const barHero = document.getElementById('bar-hero');
    const barFoe = document.getElementById('bar-foe');

    barHero.style.width = `${heroPct}%`;
    barFoe.style.width = `${foePct}%`;
    barHero.classList.toggle('low', heroPct <= 30);
    barFoe.classList.toggle('low', foePct <= 30);

    document.getElementById('hud-hero-hp').textContent = `${Math.max(0, heroHP)}/1000`;
    document.getElementById('hud-foe-hp').textContent = `${Math.max(0, foeHP)}/1000`;
  }

  function triggerTurnAlert(who) {
    const alertHero = document.getElementById('alert-hero');
    const alertFoe = document.getElementById('alert-foe');
    alertHero.classList.remove('active');
    alertFoe.classList.remove('active');

    // Force browser reflow so the 5s animation restarts cleanly
    void arena.offsetWidth;
    if (who === 'hero') alertHero.classList.add('active');
    else alertFoe.classList.add('active');
  }

  // Launches danmaku across the arena and resolves when it arrives
  function fireDanmaku({ fromHero, dodged }) {
    return new Promise((resolve) => {
      playSFX('shoot');
      const shooter = fromHero ? hero : foe;
      const pos = shooter.bullet || { x: -768, y: -160 };

      const orb = document.createElement('div');
      orb.className = 'danmaku-orb';
      orb.style.backgroundImage = `url('${ASSETS.danmaku.hero}')`;
      orb.style.backgroundPosition = `${pos.x}px ${pos.y}px`;
      orb.style.left = fromHero ? '22%' : '74%';
      arena.appendChild(orb);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          orb.style.left = fromHero ? '74%' : (dodged ? '-10%' : '22%');
        });
      });

      setTimeout(() => {
        orb.remove();
        resolve();
      }, 680);
    });
  }

  // --- PHASE 1: RPS CLASH ---
  function startRPSPhase() {
    if (queue.length === 0 || foeHP <= 0) {
      endBattle(true);
      return;
    }
    if (heroHP <= 0) {
      endBattle(false);
      return;
    }

    isBusy = false;
    bg.className = 'bg-neutral';
    setFighterPose(heroSlot, hero, 'pose-hero-idle');
    setFighterPose(foeSlot, foe, 'pose-foe-idle');
    banner.textContent = `¡Elige Piedra, Papel o Tijera! (Faltan ${queue.length})`;

    const choices = [
      { id: 'piedra', label: '✊ Piedra' },
      { id: 'papel', label: '✋ Papel' },
      { id: 'tijera', label: '✌️ Tijera' },
    ];

    controls.innerHTML = `<div class="options-row"></div>`;
    const row = controls.querySelector('.options-row');

    choices.forEach((choice) => {
      const btn = document.createElement('button');
      btn.className = 'rpg-btn choice-btn';
      btn.textContent = choice.label;
      btn.addEventListener('click', () => {
        if (isBusy || isPaused) return;
        resolveRPS(choice.id);
      });
      row.appendChild(btn);
    });
  }

  function resolveRPS(heroPick) {
    isBusy = true;
    playSFX('click');

    const keys = ['piedra', 'papel', 'tijera'];
    const foePick = keys[Math.floor(Math.random() * keys.length)];

    // Hero wins on standard RPS wins OR ties so turns stay fast
    const heroWins =
      heroPick === foePick ||
      (heroPick === 'piedra' && foePick === 'tijera') ||
      (heroPick === 'papel' && foePick === 'piedra') ||
      (heroPick === 'tijera' && foePick === 'papel');

    const attacker = heroWins ? 'hero' : 'foe';
    banner.textContent = `${hero.name}: ${heroPick.toUpperCase()} vs ${foe.name}: ${foePick.toUpperCase()}`;

    setTimeout(() => {
      startMathTurn(attacker);
    }, 900);
  }

  // --- PHASE 2: MULTIPLICATION QUESTION ---
  function startMathTurn(attacker) {
    isBusy = false;
    const currentQ = queue[0];

    triggerTurnAlert(attacker);

    if (attacker === 'hero') {
      bg.className = 'bg-attack-right';
      setFighterPose(heroSlot, hero, 'pose-hero-attack');
      banner.textContent = `¡${hero.name} ataca! ${currentQ.prompt}`;
    } else {
      bg.className = 'bg-attack-left';
      setFighterPose(foeSlot, foe, 'pose-foe-attack');
      banner.textContent = `¡${foe.name} ataca! ${currentQ.prompt}`;
    }

    controls.innerHTML = `<div class="options-row"></div>`;
    const row = controls.querySelector('.options-row');

    currentQ.options.forEach((num) => {
      const btn = document.createElement('button');
      btn.className = 'rpg-btn choice-btn';
      btn.textContent = String(num);
      btn.addEventListener('click', () => {
        if (isBusy || isPaused) return;
        handleAnswer(num, currentQ, attacker);
      });
      row.appendChild(btn);
    });
  }

  async function handleAnswer(picked, question, attacker) {
    isBusy = true;
    const isCorrect = picked === question.correct;

    if (isCorrect) {
      // Mastered! Remove from queue
      queue.shift();
      correctCount += 1;

      if (attacker === 'hero') {
        banner.textContent = `¡Correcto! ¡${hero.name} dispara!`;
        await fireDanmaku({ fromHero: true, dodged: false });

        const dmg = calculatePlayerDamage(correctCount);
        foeHP = Math.max(0, foeHP - dmg);
        updateHPBars();

        foeSlot.classList.add('damage-flicker');
        banner.textContent = `¡Impacto! -${dmg} HP a ${foe.name}`;
        setTimeout(() => foeSlot.classList.remove('damage-flicker'), 500);
      } else {
        // Dodges randomly up or down!
        playSFX('dodge');
        const heroWrap = document.getElementById('hero-wrap');
        const dodgeClass = Math.random() < 0.5 ? 'dodge-up' : 'dodge-down';
        heroWrap.classList.add(dodgeClass);
        banner.textContent = `¡Correcto! ¡${hero.name} esquiva el ataque!`;

        await fireDanmaku({ fromHero: false, dodged: true });
        heroWrap.classList.remove(dodgeClass);
      }
    } else {
      // Missed! Push failed question to back of queue so it repeats later
      const missed = queue.shift();
      queue.push(missed);
      errorCount += 1;

      const dmg = calculateEnemyDamage(errorCount);
      banner.textContent = `¡Ups! ${question.a} × ${question.b} = ${question.correct}`;

      if (attacker === 'foe') {
      } else {
        playSFX('shoot');
      }

      heroHP = Math.max(0, heroHP - dmg);
      updateHPBars();

      heroSlot.classList.add('damage-flicker');
      setTimeout(() => heroSlot.classList.remove('damage-flicker'), 500);
    }

    setTimeout(() => {
      startRPSPhase();
    }, 1300);
  }

  // --- PHASE 3: VICTORY / DEFEAT ---
  function endBattle(playerWon) {
    bg.className = 'bg-neutral';
    document.getElementById('alert-hero').classList.remove('active');
    document.getElementById('alert-foe').classList.remove('active');

    if (playerWon) {
      playSFX('bossDefeated');
      setFighterPose(foeSlot, foe, 'pose-defeat');
      markTableBeaten(tableMode);
      banner.textContent = `¡VICTORIA! ¡${hero.name} dominó la tabla! ★`;
    } else {
      playSFX('playerDefeated');
      setFighterPose(heroSlot, hero, 'pose-defeat');
      banner.textContent = `¡${hero.name} cayó! ¡Inténtalo de nuevo!`;
    }

    controls.innerHTML = `
      <div class="options-row">
        <button id="btn-battle-retry" class="rpg-btn">RETRY</button>
        <button id="btn-battle-menu" class="rpg-btn">MAIN MENU</button>
      </div>
    `;

    document.getElementById('btn-battle-retry').addEventListener('click', () => {
      playSFX('click');
      renderBattleScreen({ hero, foe, tableMode, onExitToMenu });
    });

    document.getElementById('btn-battle-menu').addEventListener('click', () => {
      playSFX('click');
      onExitToMenu();
    });
  }

  // --- PAUSE MENU ---
  document.getElementById('btn-pause').addEventListener('click', () => {
    if (isPaused) return;
    isPaused = true;
    playSFX('pause');
    pauseBGM();
    const prevBg = bg.className;
    bg.className = 'bg-neutral';

    const modalSlot = document.getElementById('battle-modal-slot');
    modalSlot.innerHTML = `
      <div class="modal-backdrop">
        <div class="rpg-box modal-panel">
          <h2 class="modal-title">PAUSED</h2>
          <button id="btn-resume" class="rpg-btn">RESUME</button>
          <button id="btn-quit-battle" class="rpg-btn danger-btn">QUIT TO MENU</button>
        </div>
      </div>
    `;

    document.getElementById('btn-resume').addEventListener('click', () => {
      playSFX('click');
      isPaused = false;
      bg.className = prevBg;
      startBGM();
      modalSlot.innerHTML = '';
    });

    document.getElementById('btn-quit-battle').addEventListener('click', () => {
      playSFX('click');
      startBGM();
      onExitToMenu();
    });
  });

  // Kick off the first turn!
  startRPSPhase();
}
