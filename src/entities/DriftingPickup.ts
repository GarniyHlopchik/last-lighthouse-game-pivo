import { CENTER_X } from '../config';
import { Enemy } from './Enemy';

// Floating supplies are collected by the beam and never block wave completion.
export abstract class DriftingPickup extends Enemy {
  damage = 0;
  scoreValue = 0;
  protected bob = Math.random() * Math.PI * 2;
  private readonly direction: number;

  constructor(x: number, y: number) {
    super(x, y, 12, 36, 0.6);
    this.direction = x < CENTER_X ? 1 : -1;
  }

  override move(dt: number): void {
    this.bob += dt * 2;
    this.vx = this.direction * this.speed;
    this.vy = Math.sin(this.bob) * 10;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
  }

  protected drawCollectionProgress(ctx: CanvasRenderingContext2D): void {
    const progress = 1 - this.hp / this.maxHp;
    if (progress <= 0) return;
    ctx.strokeStyle = '#ffcf6b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(this.x, this.y, 19, -Math.PI / 2, -Math.PI / 2 + progress * Math.PI * 2);
    ctx.stroke();
  }
}
