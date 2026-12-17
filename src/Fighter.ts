import { Enemy } from "./Enemy";

export class Fighter extends Enemy {
   constructor(hp: number, public name: string) {
      super(hp);
   }

   attack(opponent: Enemy): void {
      const damage = 15;
      opponent.receiveDamage(damage);
      console.log(`${this.name} dal ${damage} zranění`);
   }
}