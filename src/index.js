import './style.css';
import { renderMenu } from './components/menu.js';
import { renderSetupScreen } from './components/selectRival.js';
import { renderBattleScreen } from './components/battle.js';

function fadeTransition(callback) {
  const fade = document.getElementById('scene-fade');
  fade.classList.add('active');
  setTimeout(() => {
    callback();
    fade.classList.remove('active');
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
