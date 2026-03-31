import { Routes } from '@angular/router';
import { ShopComponent } from './shop.component';
import { ProductListComponent } from './product-list/product-list.component';
import { ProductDetailsComponent } from './product-details/product-details.component';
import { ShopListComponent } from '../shop-list/shop-list.component';
import { CheckoutComponent } from '../checkout/checkout.component';

export const Shoproutes: Routes = [
       
        { path: 'category/:categoryName/:id', component: ProductListComponent },
        { path: 'category', component: ProductListComponent },  
        {path: 'products/:id', component: ShopComponent},
        {path: 'search/:keyword', component:ProductListComponent},
        {path:'',redirectTo:'category', pathMatch:'full'},
        {path:'**',redirectTo:'category', pathMatch:'full'}
            
];
