import { Ball } from "./ball";
import { Game } from "./game";
import { Player } from "./player";
import "./style.css";

const canvas = document.getElementById("pong") as HTMLCanvasElement;
const player1Score = document.getElementById("player-1") as HTMLDivElement;
const player2Score = document.getElementById("player-2") as HTMLDivElement;
const game = new Game(canvas);
const PADDLE_WIDTH = game._boardRect.width * 0.01;
const PADDLE_HEIGHT = game._boardRect.height * 0.2;
const ball = new Ball({
  game,
  boundLeft: 0,
  boundRight: game._boardRect.width,
});

const player1 = new Player(
  game,
  { x: 25, y: game._boardRect.height / 2 },
  { width: PADDLE_WIDTH, height: PADDLE_HEIGHT },
);
const player2 = new Player(
  game,
  {
    x: game._boardRect.width - PADDLE_WIDTH - 25,
    y: game._boardRect.height / 2,
  },
  { width: PADDLE_WIDTH, height: PADDLE_HEIGHT },
);

function handleKeyDown(e: KeyboardEvent) {
  if (e.key === "S" || e.key === "s") {
    player1._moveDown = true;
  }
  if (e.key === "Z" || e.key === "z") {
    player1._moveUp = true;
  }
  if (e.key === "ArrowDown") {
    player2._moveDown = true;
  }
  if (e.key === "ArrowUp") {
    player2._moveUp = true;
  }
}
function handleKeUp(e: KeyboardEvent) {
  if (e.key === "S" || e.key === "s") {
    player1._moveDown = false;
  }
  if (e.key === "Z" || e.key === "z") {
    player1._moveUp = false;
  }
  if (e.key === "ArrowDown") {
    player2._moveDown = false;
  }
  if (e.key === "ArrowUp") {
    player2._moveUp = false;
  }
}

window.addEventListener("keydown", handleKeyDown);
window.addEventListener("keyup", handleKeUp);

const loop = () =>
  window.requestAnimationFrame(() => {
    if (ball._isOutRight) {
      player1._increaseScore();
      player1Score.textContent = player1._score.toString();
      ball._reset();
    }
    if (ball._isOutLeft) {
      player2._score++;
      player2Score.textContent = player2._score.toString();
      ball._reset();
    }

    if (
      ball._position.x >= player2._position.x - ball._ballSize &&
      ball._position.y >= player2._position.y &&
      ball._position.y <= player2._position.y + PADDLE_HEIGHT
    ) {
      ball._speed *= 1.05;
      const relative = player2._getRelativePosition(ball._position.y);
      const clamped = Math.max(-1, Math.min(1, relative));
      const maxAngle = Math.PI / 3;
      const angle = clamped * maxAngle;
      const direction = ball._position.x < game._boardRect.width / 2 ? 1 : -1;
      ball._setVelocity({
        x: Math.cos(angle) * direction * ball._speed,
        y: Math.sin(angle) * ball._speed,
      });
    }
    if (
      ball._position.x <= player1._position.x + ball._ballSize + PADDLE_WIDTH &&
      ball._position.y >= player1._position.y &&
      ball._position.y <= player1._position.y + PADDLE_HEIGHT
    ) {
      ball._speed *= 1.05;
      const relative = player1._getRelativePosition(ball._position.y);
      const clamped = Math.max(-1, Math.min(1, relative));
      const maxAngle = Math.PI / 3;
      const angle = clamped * maxAngle;
      const direction = ball._position.x < game._boardRect.width / 2 ? 1 : -1;
      ball._setVelocity({
        x: Math.cos(angle) * direction * ball._speed,
        y: Math.sin(angle) * ball._speed,
      });
    }
    if (
      ball._position.y >= game._boardRect.height - ball._ballSize ||
      ball._position.y <= 0 + ball._ballSize
    ) {
      const angle = Math.atan2(ball._velocity.y, ball._velocity.x);
      const newAngle = -angle;
      ball._setVelocity({
        x: Math.cos(newAngle) * ball._speed,
        y: Math.sin(newAngle) * ball._speed,
      });
    }
    game._clearBoard();
    player1._draw();
    player2._draw();
    ball._draw();
    ball._move();
    if (player1._moveDown && !player1._touchesBottom) {
      player1._down();
    }
    if (player1._moveUp && !player1._touchesTop) {
      player1._up();
    }
    if (player2._moveDown && !player2._touchesBottom) {
      player2._down();
    }
    if (player2._moveUp && !player2._touchesTop) {
      player2._up();
    }
    loop();
  });

window.requestAnimationFrame(() => {
  loop();
});
