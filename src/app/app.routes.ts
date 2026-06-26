import { Routes } from '@angular/router';
import { App } from './app';
import { PalestrantesPage } from './palestrantes-page/palestrantes-page';

export const routes: Routes = [
  {
    path: 'tickets',
    component: App,
  },
  {
    path: 'palestrantes',
    component: PalestrantesPage,
  },
];
