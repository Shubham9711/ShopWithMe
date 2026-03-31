import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterOutlet } from '@angular/router';
import { ProductListComponent } from './product-list/product-list.component';
import { CategoriesComponent } from './categories/categories.component';
import { CommonModule } from '@angular/common';
import { ProductDetailsComponent } from './product-details/product-details.component';

@Component({
  selector: 'app-shop',
  imports: [RouterOutlet,CategoriesComponent,CommonModule,ProductDetailsComponent], 
  templateUrl: './shop.component.html',
  styleUrl: './shop.component.css'
})
export class ShopComponent implements OnInit{
  private route = inject(Router);
  private activatedRoute = inject(ActivatedRoute)
  detailCommponent: boolean = false;

  ngOnInit(): void {
    this.activatedRoute.url.subscribe(urlSegments => {
      this.detailCommponent = urlSegments.some(segment => segment.path === "products");
    });
  }


    
}