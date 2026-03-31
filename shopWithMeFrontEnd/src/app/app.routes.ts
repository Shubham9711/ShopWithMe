import { Routes } from '@angular/router';
import { ShopComponent } from './shop/shop.component';
import { Shoproutes } from './shop/shop.routes';
import { ShopListComponent } from './shop-list/shop-list.component';
import { CheckoutComponent } from './checkout/checkout.component';
import { AuthComponent } from './auth/auth.component';
import { AuthGuard, authGuardFn } from '@auth0/auth0-angular';

export const routes: Routes = [
  { path: '', redirectTo: '/shop', pathMatch: 'full' },
  { path: 'shopList', component: ShopListComponent },
  { path: 'checkout', component: CheckoutComponent, canActivate: [AuthGuard] },
  { path: 'shop', component: ShopComponent, children: Shoproutes },
  { path: 'auth', component: AuthComponent },
  // {path:'cart',
  //   loadChildren: () => import('./shopping-list/shopping-list.module').then(m => m.shoppingListModule)
  // },
  // {path:'auth',
  //   loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule)//used for lazy loading
  // },
];
