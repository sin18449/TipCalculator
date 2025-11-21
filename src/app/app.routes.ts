import { Routes } from '@angular/router';
import { InputComponent } from './input/input.component';
import { OutputComponent } from './output/output.component';

export const routes: Routes = [
  { path: '', redirectTo: 'input', pathMatch: 'full' }, // Default to input page
  { path: 'input', component: InputComponent },
  { path: 'output', component: OutputComponent },
];
