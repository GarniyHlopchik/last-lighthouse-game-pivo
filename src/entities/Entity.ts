export abstract class Entity {
  dead = false;

  constructor(
    public x: number,
    public y: number,
    public radius: number,
  ) {}

  abstract update(dt: number): void;

  dispose(): void {
    this.dead = true;
  }

  abstract draw(ctx: CanvasRenderingContext2D): void;
}
