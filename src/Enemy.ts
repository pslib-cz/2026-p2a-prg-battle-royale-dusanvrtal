export abstract class Enemy {
   protected _currentHp: number;
   protected _maxHp: number;
   public isParalyzed: boolean = false;
   
   constructor(hp: number) {
    this._currentHp = hp;
    this._maxHp = hp;   
   }
   
   get hp(): number {
    return this._currentHp
   }
   get maxHp(): number {
    return this._maxHp
   }

   get isAlive(): boolean{
    return this._currentHp > 0;
   }

   receiveDamage(amount: number): void{
    this._currentHp = this._currentHp - amount
    if (this._currentHp < 0) {
        this._currentHp = 0;
    }
   }

   removeParalyzed(): void {
    this.isParalyzed = false;
   }

    pickOpponent(combatants: Enemy[]): Enemy | null {
        const targets = combatants.filter(c => c.isAlive && c !== this);
    if (targets.length === 0) {
        return null;
    }
        const index = Math.floor(Math.random() * targets.length);
        return targets[index];
    } 
   abstract attack (opponent: Enemy): void;
   
    toString(): string {
    return `${this.constructor.name} – HP: ${this._currentHp}/${this._maxHp}`;
    }
}