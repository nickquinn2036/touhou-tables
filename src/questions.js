function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Fisher-Yates shuffle
function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildOptions(a, b) {
  const correct = a * b;
  const traps = new Set();

  const step = Math.max(1, a);
  const stepTrap = Math.random() < 0.5 ? correct + step : Math.max(0, correct - step);
  if (stepTrap !== correct) traps.add(stepTrap);

  const addTrap = a + b;
  if (addTrap !== correct) traps.add(addTrap);

  while (traps.size < 2) {
    const candidate = Math.max(0, correct + randomInt(-5, 9));
    if (candidate !== correct) {
      traps.add(candidate);
    }
  }

  return shuffle([correct, ...traps]);
}

export function createTableQueue(tableMode) {
  const deck = [];

  for (let i = 1; i <= 10; i++) {
    const a = tableMode === 'random' ? randomInt(0, 10) : Number(tableMode);
    const b = tableMode === 'random' ? randomInt(0, 10) : i;

    deck.push({
      id: `${a}x${b}-${i}`,
      a,
      b,
      prompt: `¿Cuánto es ${a} × ${b}?`,
      correct: a * b,
      options: buildOptions(a, b),
    });
  }
  return shuffle(deck);
}

export function calculatePlayerDamage(correctCount) {
  return 45 + correctCount * 10;
}

export function calculateEnemyDamage(errorCount) {
  return 90 + errorCount * 22 + randomInt(-15, 15);
}
