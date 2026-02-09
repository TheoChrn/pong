export class Game {
  public _canvas: HTMLCanvasElement;
  constructor(canvas: HTMLCanvasElement) {
    this._canvas = canvas;
    this._canvas.width = window.innerWidth;
    this._canvas.height = window.innerHeight;
  }
  public get _getContext(): CanvasRenderingContext2D {
    const ctx = this._canvas.getContext("2d");
    if (!ctx) throw new Error("Context must be defined");
    return ctx;
  }

  public get _boardRect() {
    const { clientHeight, clientWidth } = this._canvas;
    return { height: clientHeight, width: clientWidth };
  }

  _clearBoard() {
    const context = this._getContext;
    const boardRect = this._boardRect;
    context.clearRect(0, 0, boardRect.width, boardRect.height);
  }
}
