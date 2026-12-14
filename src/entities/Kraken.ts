import { Enemy } from './Enemy';

// Match these to your Brute.ts values
const BRUTE_RADIUS = 28;
const BRUTE_SPEED = 55;
const BRUTE_HP = 120;
const BRUTE_DAMAGE = 25;

export class Kraken extends Enemy {
  private animTime = 0;

  constructor(x: number, y: number) {
    super(
      x,
      y,
      Math.round(BRUTE_RADIUS * 1.2), // +20% bigger than Brute
      Math.round(BRUTE_SPEED * 1.15), // slightly faster than Brute
      Math.round(BRUTE_HP * 1.6),     // significantly more HP
    );
    this.damage = Math.round(BRUTE_DAMAGE * 1.5);
    this.scoreValue = 100;
    this.color = '#9333ea';
  }

  override update(dt: number): void {
    this.animTime += dt;
    super.update(dt);
  }

  draw(ctx: CanvasRenderingContext2D): void {
    ctx.save();
    ctx.translate(this.x, this.y);

    // Rotate slightly toward movement direction
    const facing = Math.atan2(this.vy, this.vx);
    ctx.rotate(facing + Math.PI / 2);

    const r = this.radius;

    // 1. Waving tentacles around the lower half
    const tentacleCount = 6;
    ctx.strokeStyle = '#6b21a8';
    ctx.lineWidth = Math.max(3, r * 0.14);
    ctx.lineCap = 'round';

    for (let i = 0; i < tentacleCount; i++) {
      const spread = ((i / (tentacleCount - 1)) - 0.5) * 1.8;
      const wave = Math.sin(this.animTime * 6 + i * 1.1) * (r * 0.22);
      const startX = Math.sin(spread) * (r * 0.55);
      const startY = Math.cos(spread) * (r * 0.45);
      const endX = Math.sin(spread) * (r * 1.15) + wave;
      const endY = r * 1.15;

      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.quadraticCurveTo(startX + wave * 0.6, (startY + endY) * 0.55, endX, endY);
      ctx.stroke();
    }

    // 2. Bulbous Kraken head / mantle
    ctx.fillStyle = this.stunTimer > 0 ? '#d8b4fe' : this.color;
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.15, r * 0.72, r * 0.92, 0, 0, Math.PI * 2);
    ctx.fill();

    // Side fins / crown ridges
    ctx.fillStyle = '#7e22ce';
    ctx.beginPath();
    ctx.ellipse(-r * 0.62, -r * 0.35, r * 0.22, r * 0.38, -0.4, 0, Math.PI * 2);
    ctx.ellipse(r * 0.62, -r * 0.35, r * 0.22, r * 0.38, 0.4, 0, Math.PI * 2);
    ctx.fill();

    // 3. Glowing eyes
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(-r * 0.26, r * 0.12, r * 0.14, 0, Math.PI * 2);
    ctx.arc(r * 0.26, r * 0.12, r * 0.14, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#1e1b4b';
    ctx.beginPath();
    ctx.arc(-r * 0.26, r * 0.14, r * 0.06, 0, Math.PI * 2);
    ctx.arc(r * 0.26, r * 0.14, r * 0.06, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}
