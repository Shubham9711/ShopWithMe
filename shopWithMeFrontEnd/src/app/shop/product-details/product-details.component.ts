import { Component, ElementRef, inject, OnInit, viewChild } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../service/product.service';
import { product } from '../../common/product.model';
import { CommonModule } from '@angular/common';
import { CartItem } from '../../common/cartItem.model';
import { CartService } from '../../service/cart.service';

@Component({
  selector: 'app-product-details',
  imports: [CommonModule,RouterLink],
  standalone: true,
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent implements OnInit{
  private activatedRoute = inject(ActivatedRoute);
  private productService = inject(ProductService);
  public quant = viewChild.required<ElementRef<HTMLFormElement>>('quantity');
  public product!:product
  cartSer = inject(CartService);
  
  ngOnInit(): void {
    this.activatedRoute.params.subscribe(
      params => {
        this.listProductById();
      }
    )
  }
  
 listProductById() {

  const pid = this.activatedRoute.snapshot.paramMap.get('id');
        if(pid){
          this.productService.productById(+pid).subscribe(
            data => {  
              this.product = data;
            }
          );
        }
  }

  addToCart(){
         let item:CartItem = new CartItem(this.product);
         item.quantity = +this.quant().nativeElement['value'];              
         this.cartSer.addToCart(item);
    }
}
 
