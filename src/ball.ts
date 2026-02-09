import type { Game } from "./game";

export type Position = { x: number; y: number };
type Velocity = { x: number; y: number };
export class Ball {
  _game: Game;
  _position: Position;
  _velocity: { x: number; y: number };
  _ballSize: number;
  _boundLeft: number;
  _boundRight: number;
  _speed: number;

  constructor({
    game,
    boundLeft,
    boundRight,
  }: {
    game: Game;
    boundLeft: number;
    boundRight: number;
  }) {
    this._game = game;
    this._position = {
      x: game._boardRect.width / 2,
      y: game._boardRect.height / 2,
    };
    this._ballSize = 20;
    this._boundLeft = boundLeft;
    this._boundRight = boundRight;
    this._speed = 5;
    const angle = (Math.random() * Math.PI) / 2 - Math.PI / 4;
    this._velocity = {
      x: Math.cos(angle) * this._speed,
      y: Math.sin(angle) * this._speed,
    };
  }

  public _setVelocity(velocity: Velocity) {
    this._velocity = velocity;
  }

  public get _isOutLeft() {
    return this._position.x <= 0 + this._ballSize;
  }
  public get _isOutRight() {
    return this._position.x >= this._boundRight - this._ballSize;
  }

  _collideX() {
    this._velocity.x *= -1.05;
  }
  _collideY() {
    this._velocity.y *= -1.05;
  }

  _reset() {
    this._position = {
      x: this._game._boardRect.width / 2,
      y: this._game._boardRect.height / 2,
    };
    this._velocity = { x: 5, y: 5 };
  }

  _move() {
    this._position.x += this._velocity.x;
    this._position.y += this._velocity.y;
  }

  _draw() {
    const context = this._game._getContext;
    context.beginPath();
    context.arc(
      this._position.x,
      this._position.y,
      this._ballSize,
      0,
      2 * Math.PI,
    );
    context.fillStyle = "white";
    context.fill();
  }
}
