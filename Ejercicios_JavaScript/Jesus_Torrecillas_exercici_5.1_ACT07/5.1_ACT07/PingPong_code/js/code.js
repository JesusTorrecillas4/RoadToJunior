const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const btnReiniciar = document.querySelector('#btnReiniciar');

// Tamaños y ajustes
const paddleWidth = 10, paddleHeight = 100;
const ballSize = 10;          // radio de la pelota
const paddleSpeed = 6;        // velocidad de las paletas
const initialSpeed = 1;       // velocidad inicial de la pelota
const maxSpeed = 3;          // velocidad máxima de la pelota
const winningScore = 5;       // puntos para ganar

// Paletas (con su puntuación)
const player = { x: 10, y: canvas.height / 2 - paddleHeight / 2, score: 0 };
const player2 = { x: canvas.width - 20, y: canvas.height / 2 - paddleHeight / 2, score: 0 };

// Pelota
const ball = {
  x: canvas.width / 2,
  y: canvas.height / 2,
  vx: initialSpeed,
  vy: initialSpeed,
  size: ballSize
};

// Estado del juego
let gameOver = false;
let winner = '';

// Teclas pulsadas
const keys = {};

document.addEventListener('keydown', function (e) {
  keys[e.key.toLowerCase()] = true;
  // Evita que la página haga scroll con las flechas
  if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
    e.preventDefault();
  }
});

document.addEventListener('keyup', function (e) {
  keys[e.key.toLowerCase()] = false;
});

// ---------- Dibujo ----------

function drawRect(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function drawCircle(x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2, false);
  ctx.closePath();
  ctx.fill();
}

function drawText(text, x, y, size) {
  ctx.fillStyle = 'white';
  ctx.font = size + 'px Arial';
  ctx.textAlign = 'center';
  ctx.fillText(text, x, y);
}

// ---------- Lógica ----------

// direccion: -1 = hacia el jugador 1 (izquierda), 1 = hacia el jugador 2 (derecha)
function resetBall(direccion) {
  ball.x = canvas.width / 2;
  ball.y = canvas.height / 2;
  ball.vx = initialSpeed * direccion;
  ball.vy = initialSpeed * (Math.random() > 0.5 ? 1 : -1);
}

function updatePaddles() {
  // Jugador 1: W / S
  if (keys['w']) player.y -= paddleSpeed;
  if (keys['s']) player.y += paddleSpeed;

  // Jugador 2: flecha arriba / flecha abajo
  if (keys['arrowup']) player2.y -= paddleSpeed;
  if (keys['arrowdown']) player2.y += paddleSpeed;

  // Límites del canvas
  player.y = Math.max(0, Math.min(canvas.height - paddleHeight, player.y));
  player2.y = Math.max(0, Math.min(canvas.height - paddleHeight, player2.y));
}

function checkWinner() {
  if (player.score >= winningScore) {
    gameOver = true;
    winner = 'Jugador 1';
  } else if (player2.score >= winningScore) {
    gameOver = true;
    winner = 'Jugador 2';
  }
}

function updateBall() {
  ball.x += ball.vx;
  ball.y += ball.vy;

  // Rebote arriba y abajo (teniendo en cuenta el radio)
  if (ball.y - ball.size <= 0) {
    ball.y = ball.size;
    ball.vy = Math.abs(ball.vy);
  }
  if (ball.y + ball.size >= canvas.height) {
    ball.y = canvas.height - ball.size;
    ball.vy = -Math.abs(ball.vy);
  }

  // Rebote con la paleta del jugador 1 (solo si la pelota va hacia la izquierda)
  if (
    ball.vx < 0 &&
    ball.x - ball.size <= player.x + paddleWidth &&
    ball.x + ball.size >= player.x &&
    ball.y + ball.size >= player.y &&
    ball.y - ball.size <= player.y + paddleHeight
  ) {
    ball.vx = Math.abs(ball.vx);
    ball.x = player.x + paddleWidth + ball.size; // evita que se quede atrapada
    speedUp();
  }

  // Rebote con la paleta del jugador 2 (solo si la pelota va hacia la derecha)
  if (
    ball.vx > 0 &&
    ball.x + ball.size >= player2.x &&
    ball.x - ball.size <= player2.x + paddleWidth &&
    ball.y + ball.size >= player2.y &&
    ball.y - ball.size <= player2.y + paddleHeight
  ) {
    ball.vx = -Math.abs(ball.vx);
    ball.x = player2.x - ball.size; // evita que se quede atrapada
    speedUp();
  }

  // Punto para el jugador 2 (la pelota pasa por detrás del jugador 1)
  if (ball.x < 0) {
    player2.score++;
    checkWinner();
    resetBall(-1); // va hacia quien ha perdido el punto
  }

  // Punto para el jugador 1 (la pelota pasa por detrás del jugador 2)
  if (ball.x > canvas.width) {
    player.score++;
    checkWinner();
    resetBall(1);
  }
}

// Opcional: la pelota acelera un poco con cada golpe
function speedUp() {
  if (Math.abs(ball.vx) < maxSpeed) {
    ball.vx *= 1.05;
    ball.vy *= 1.05;
  }
}

function reiniciarJuego() {
  player.score = 0;
  player2.score = 0;
  player.y = canvas.height / 2 - paddleHeight / 2;
  player2.y = canvas.height / 2 - paddleHeight / 2;
  gameOver = false;
  winner = '';
  resetBall(Math.random() > 0.5 ? 1 : -1);
}

btnReiniciar.addEventListener('click', function () {
  reiniciarJuego();
  btnReiniciar.blur(); // quita el foco del botón para que no interfiera con el teclado
});

// ---------- Dibujar todo ----------

function draw() {
  // Fondo
  drawRect(0, 0, canvas.width, canvas.height, '#222');

  // Línea central
  for (let y = 0; y < canvas.height; y += 30) {
    drawRect(canvas.width / 2 - 2, y, 4, 15, '#555');
  }

  // Paletas
  drawRect(player.x, player.y, paddleWidth, paddleHeight, 'white');
  drawRect(player2.x, player2.y, paddleWidth, paddleHeight, 'white');

  // Pelota
  drawCircle(ball.x, ball.y, ball.size, 'white');

  // Marcador (parte superior)
  drawText(player.score, canvas.width / 4, 50, 40);
  drawText(player2.score, (canvas.width / 4) * 3, 50, 40);

  // Mensaje de ganador
  if (gameOver) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    drawText('¡Ganador!', canvas.width / 2, canvas.height / 2 - 10, 50);
    drawText(winner, canvas.width / 2, canvas.height / 2 + 40, 30);
  }
}

function gameLoop() {
  if (!gameOver) {
    updatePaddles();
    updateBall();
  }
  draw();
  requestAnimationFrame(gameLoop);
}

gameLoop();