import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatRadioModule } from '@angular/material/radio';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card'; // Using Card for layout
import { Tip } from '../tip';

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule,
    MatFormFieldModule,
    MatRadioModule,
    MatCheckboxModule,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './input.html',
  styleUrl: './input.css'
})
export class Input {
  tipForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private tipService: Tip
  ) {
    // Define the form group with validators
    this.tipForm = this.fb.group({
      cost: [null, [Validators.required, Validators.min(0)]],
      quality: [0.15, Validators.required], // Default to Okay (15%)
      roundUp: [false]
    });
  }

  submit() {
    if (this.tipForm.valid) {
      // Save data to the service
      this.tipService.cost = this.tipForm.value.cost;
      this.tipService.quality = this.tipForm.value.quality;
      this.tipService.roundUp = this.tipForm.value.roundUp;

      // Navigate to the output page
      this.router.navigate(['/output']);
    }
  }
}
