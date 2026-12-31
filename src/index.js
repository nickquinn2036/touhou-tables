import './style.css';
import { renderMenu } from './components/menu.js';
import { renderSetupScreen } from './components/selectRival.js';
import { renderBattleScreen } from './components/battle.js';

let isTransitioning = false;

function fadeTransition(callback) {
  if (isTransitioning) return;
  isTransitioning = true;

  const fade = document.getElementById('scene-fade');
  fade.classList.add('active');
  setTimeout(() => {
    callback();
    fade.classList.remove('active');
    isTransitioning = false;
  }, 350);
}

function goToMenu() {
  fadeTransition(() => {
    renderMenu(goToSetup);
  });
  
}

function goToSetup() {
  fadeTransition(() => {
    renderSetupScreen({
      onBackToMenu: goToMenu,
      onStartBattle: (battleConfig) => {
        fadeTransition(() => {
          renderBattleScreen({
            ...battleConfig,
            onExitToMenu: goToMenu,
          });
        });
      },
    });
  });
}

// Start on the Main Menu when the page loads
renderMenu(goToSetup);
