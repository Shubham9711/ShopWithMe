import { Component, inject, OnInit } from '@angular/core';
import { CartService } from '../service/cart.service';
import { CartItem } from '../common/cartItem.model';
import { CommonModule } from '@angular/common';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-shop-list',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './shop-list.component.html',
  styleUrl: './shop-list.component.css',
})
export class ShopListComponent implements OnInit {
  public cartService = inject(CartService);
  public cartItems: CartItem[] = [];
  public subTotal: number = 0;
  public TotalValue = 0;
  public discount = 0;
  public shippingChrg = 0;
  private route = inject(Router);

  ngOnInit(): void {
    this.cartItems = this.cartService.cartItems;
    this.SubTotalCalculation();
  }

  updateQuantity(itemId: number, valueAdded: number) {
    this.cartService.updateItem(itemId, valueAdded);
    this.SubTotalCalculation();
  }

  SubTotalCalculation() {
    let Total = 0;
    for (let currentCartItem of this.cartItems) {
      Total += currentCartItem.unitPrice * currentCartItem.quantity;
    }
    this.subTotal = Total;
    this.TotalValue = this.subTotal - this.discount + this.shippingChrg;
  }

  removeItem(id: number) {
    this.cartService.removeItem(id);
    this.SubTotalCalculation();
  }

  proceedToCheckout() {
    this.route.navigate(['checkout']);
  }
}
