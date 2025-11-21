import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { Tip} from '../tip';

@Component({
  selector: 'app-output',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatListModule],
  templateUrl: './output.html',
  styleUrl: './output.css'
})
export class Output implements OnInit {
  cost: number = 0;
  quality: number = 0;
  roundUp: boolean = false;
  tipAmount: number = 0;
  totalAmount: number = 0;

  constructor(private tipService: Tip, private router: Router) {}

  ngOnInit() {
    // Retrieve values from the service
    this.cost = this.tipService.cost;
    this.quality = this.tipService.quality;
    this.roundUp = this.tipService.roundUp;

    // Calculate results using service methods
    this.tipAmount = this.tipService.getTip();
    this.totalAmount = this.tipService.getTotal();
  }

  goBack() {
    this.router.navigate(['/input']);
  }
}
