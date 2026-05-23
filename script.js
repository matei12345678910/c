const audioEl = document.getElementById('page-audio');
const overlay = document.getElementById('audio-overlay');
const overlayButton = document.getElementById('overlay-button');
const particles = document.getElementById('particles');
const audioCtx = (window.AudioContext || window.webkitAudioContext) ? new (window.AudioContext || window.webkitAudioContext)() : null;

function tryPlayAudio() {
  if (!audioEl) return;
  audioEl.play().then(() => {
    hideOverlay();
  }).catch(() => {
    showOverlay();
  });
}

function showOverlay() {
  overlay.classList.remove('hidden');
}

function hideOverlay() {
  overlay.classList.add('hidden');
}

function resumeAudioContext() {
  if (!audioCtx) return;
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('.container');
  requestAnimationFrame(() => container.classList.add('entered'));
  tryPlayAudio();
});

audioEl.addEventListener('play', () => {
  hideOverlay();
});

audioEl.addEventListener('pause', () => {
  // keep controls visible
});

overlayButton.addEventListener('click', () => {
  resumeAudioContext();
  tryPlayAudio();
});

window.addEventListener('pointerdown', () => {
  resumeAudioContext();
  if (audioEl.paused) {
    tryPlayAudio();
  }
}, { once: true });

function spawnStars(x, y, count = 12) {
  for (let i = 0; i < count; i++) {
    const star = document.createElement('span');
    star.className = 'star';
    const size = 6 + Math.random() * 16;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${x - size / 2}px`;
    star.style.top = `${y - size / 2}px`;
    const angle = Math.random() * Math.PI * 2;
    const distance = 40 + Math.random() * 180;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance - 20;
    star.style.setProperty('--dx', `${dx}px`);
    star.style.setProperty('--dy', `${dy}px`);
    star.style.setProperty('--rot', `${Math.random() * 720 - 360}deg`);
    star.style.setProperty('--duration', `${700 + Math.random() * 900}ms`);
    particles.appendChild(star);
    star.addEventListener('animationend', () => star.remove());
  }
}

window.addEventListener('click', (event) => {
  spawnStars(event.clientX, event.clientY, 12);
});

(function setupRpsGame() {
  const choices = document.querySelectorAll('.rps-card .choices button');
  const playerMoveEl = document.querySelector('.player-move');
  const compMoveEl = document.querySelector('.comp-move');
  const outcomeEl = document.querySelector('.rps-card .outcome');
  const pScoreEl = document.querySelector('.player-score');
  const cScoreEl = document.querySelector('.comp-score');
  let playerScore = 0;
  let compScore = 0;

  const labels = {
    rock: 'Piatra',
    paper: 'Hârtie',
    scissors: 'Foarfecă'
  };

  const winMap = {
    rock: 'scissors',
    paper: 'rock',
    scissors: 'paper'
  };

  function randomMove() {
    return ['rock', 'paper', 'scissors'][Math.floor(Math.random() * 3)];
  }

  function decide(player, comp) {
    if (player === comp) return 'remiză';
    return winMap[player] === comp ? 'ai câștigat' : 'calculatorul câștigă';
  }

  choices.forEach(button => {
    button.addEventListener('click', () => {
      const player = button.dataset.move;
      const comp = randomMove();
      playerMoveEl.textContent = labels[player];
      compMoveEl.textContent = labels[comp];
      const result = decide(player, comp);
      outcomeEl.textContent = result;
      if (result === 'ai câștigat') {
        playerScore += 1;
        pScoreEl.textContent = playerScore;
      } else if (result === 'calculatorul câștigă') {
        compScore += 1;
        cScoreEl.textContent = compScore;
      }
    });
  });
})();
