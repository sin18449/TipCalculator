import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Tip {
  // Variables to store data shared between pages
  cost: number = 0;
  quality: number = 0; // This will store the percentage (e.g., 0.15)
  roundUp: boolean = false;

  constructor() { }

  // Logic to calculate the tip
  getTip(): number {
    let tip = this.cost * this.quality;

    // Round up if the checkbox was selected
    if (this.roundUp) {
      tip = Math.ceil(tip);
    }
    return tip;
  }

  // Logic to calculate the total bill
  getTotal(): number {
    return this.cost + this.getTip();
  }
}
