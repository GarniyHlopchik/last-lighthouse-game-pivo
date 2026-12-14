import { MovingEntity } from './MovingEntity';

export abstract class LivingEntity extends MovingEntity {
  hp: number;
  maxHp: number;
  lit = false;

  constructor(x: number, y: number, radius: number, speed: number, hp: number) {
    super(x, y, radius, speed);
    this.hp = hp;
    this.maxHp = hp;
  }

  takeDamage(amount: number): void {
    if (this.dead) return;
    this.hp -= amount;
    if (this.hp <= 0) {
      this.hp = 0;
      this.dispose();
      this.onDeath();
    }
  }

  protected onDeath(): void {}
}
