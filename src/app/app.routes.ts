import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { EppctComponent } from './eppct/eppct.component';
import { CceComponent } from './cce/cce.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'eppct', component: EppctComponent },
  { path: 'cce', component: CceComponent },
  { path: '**', redirectTo: '' }
];
