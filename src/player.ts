import type { Position } from "./ball";
import type { Game } from "./game";

type Size = { width: number; height: number };
export class Player {
  public _score: number;
  public _game: Game;
  public _position: Position;
  private _size: Size;
  private _velocity: number;
  public _moveDown: boolean;
  public _moveUp: boolean;
  public _center: number;

  constructor(game: Game, position: Position, size: Size) {
    this._score = 0;
    this._game = game;
    this._position = position;
    this._size = size;
    this._moveDown = false;
    this._moveUp = false;
    this._velocity = 10;
    this._center = this._position.y + this._size.height / 2;
  }

  _getRelativePosition(ballY: number): number {
    const center = this._position.y + this._size.height / 2;
    return (ballY - center) / (this._size.height / 2);
  }

  public get _touchesTop(): boolean {
    return this._position.y <= 0;
  }
  public get _touchesBottom(): boolean {
    return this._position.y >= this._game._boardRect.height - this._size.height;
  }

  public _increaseScore() {
    this._score++;
  }

  _up() {
    this._position.y -= this._velocity;
  }
  _down() {
    this._position.y += this._velocity;
  }

  _draw() {
    const context = this._game._getContext;
    context.fillStyle = "white";
    context.fillRect(
      this._position.x,
      this._position.y,
      this._size.width,
      this._size.height,
    );
  }
}
