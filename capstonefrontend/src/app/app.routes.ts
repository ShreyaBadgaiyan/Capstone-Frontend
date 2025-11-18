import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Opdqueue } from './opdqueue/opdqueue';
import { Inventory } from './inventory/inventory';
import { Admission } from './admission/admission';
import { Billing } from './billing/billing';
import { Reports } from './reports/reports';

// export const routes: Routes = [
//   { path: '', redirectTo: 'dashboard', pathMatch: 'full' }, // 👈 auto-redirect to Dashboard
//   { path: 'dashboard', component: Dashboard },
//    { path: 'opdqueue', component: Opdqueue },
//    { path: 'inventory', component: Inventory },
//    { path: 'admission', component: Admission },
//    { path: 'billing', component: Billing },
//     { path: 'reports', component: Reports },
//   // add more routes here later...
// ];

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard),
  },
  {
    path: 'opdqueue',
    loadComponent: () => import('./opdqueue/opdqueue').then(m => m.Opdqueue),
  },
  {
    path: 'inventory',
    loadComponent: () => import('./inventory/inventory').then(m => m.Inventory),
  },
  {
    path: 'admission',
    loadComponent: () => import('./admission/admission').then(m => m.Admission),
  },
  {
    path: 'billing',
    loadComponent: () => import('./billing/billing').then(m => m.Billing),
  },
  {
    path: 'reports',
    loadComponent: () => import('./reports/reports').then(m => m.Reports),
  },
  {
    path: 'wardmanagement',
    loadComponent: () => import('./wardmanagement/wardmanagement').then(m => m.Wardmanagement),
  },
];

