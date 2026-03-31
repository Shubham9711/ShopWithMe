import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductListComponent } from './shop/product-list/product-list.component';
import { HeaderComponent } from './header/header.component';
import { CategoriesComponent } from './shop/categories/categories.component';
import { AuthService } from '@auth0/auth0-angular';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'shopWithMeFrontEnd';
}
