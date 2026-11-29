import { Routes } from '@angular/router';
import { HomePage } from './pages/home-page/home-page';
import { CartPage } from './pages/cart-page/cart-page';

export const routes: Routes = [
  { path: '', component: HomePage, title: 'Mercado Artesanías' },
  { path: 'carrito', component: CartPage, title: 'Carrito | Mercado Artesanías' },
  { path: '**', redirectTo: '' },
];
