import type { FlashEvent } from '../EventBus';
import { GameManager } from '../GameManager';
import { Utils } from '../Utils';
import type { Entity } from './Entity';
import { applyVelocity, steerTowards, type Steerable } from './Movement';

export abstract class Enemy implements Entity, Steerable {
  dead = false;
  lit = false;

  vx = 0;
  vy = 0;

  hp: number;
  maxHp: number;

  damage = 10;
  scoreValue = 10;
  color = '#ffffff';
  stunTimer = 0;
  chaseTarget: { x: number; y: number } | null = null;

  private readonly unsubscribeFlash: () => void;

  constructor(
    public x: number,
    public y: number,
    public radius: number,
    public speed: number,
    hp: number,
  ) {
    this.hp = hp;
    this.maxHp = hp;
    this.unsubscribeFlash = GameManager.instance.events.on('flash', this.onFlash);
  }

  abstract draw(ctx: CanvasRenderingContext2D): void;

  update(dt: number): void {
    if (this.stunTimer > 0) {
      this.stunTimer -= dt;
      return;
    }

    this.move(dt);
  }

  move(dt: number): void {
    const target = this.chaseTarget ?? GameManager.instance.player;
    steerTowards(this, target.x, target.y);
    applyVelocity(this, dt);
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

  dispose(): void {
    if (this.dead) return;
    this.dead = true;
    this.unsubscribeFlash();
  }

  protected onDeath(): void {
    const gm = GameManager.instance;
    gm.addScore(this.scoreValue);
    gm.game.spawnParticles(this.x, this.y, this.color, 16);
    gm.game.playSound('kill');
  }

  private readonly onFlash = (event: FlashEvent): void => {
    if (this.dead) return;

    if (Utils.distance(this.x, this.y, event.x, event.y) > event.radius + this.radius) {
      return;
    }

    this.stunTimer = 1.2;
    GameManager.instance.game.spawnParticles(this.x, this.y, '#ffffff', 3);
    this.takeDamage(1.5);
  };
}
