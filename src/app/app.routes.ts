import { Routes } from '@angular/router';
import { Input } from './input/input';
import { Output } from './output/output';

export const routes: Routes = [
  { path: '', redirectTo: 'input', pathMatch: 'full' }, // Default to input page
  { path: 'input', component: Input },
  { path: 'output', component: Output },
];
