import { Injectable } from '@angular/core';
import { product } from '../common/product.model';
import { CartItem } from '../common/cartItem.model';
import { BehaviorSubject, ReplaySubject, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  cartItems: CartItem[] = [];

  /*BehaviorSubject is a subclass of Subject
 • Has a notion of "current value"
 • Stores the latest message/event ... and sends to new subscribers 

BehaviorSubjects are useful for representing "values over time". 
For instance, an event stream of birthdays is a Subject, but the 
stream of a person's age would be a BehaviorSubject
*/

  /* ReplaySubject is a subclass of Subject
 • Will also "replay events" for new subscribers who join later
 • Keep a buffer of previous events ... and send to new subscribers*/

  totalItems: Subject<CartItem[]> = new BehaviorSubject<CartItem[]>([]);
  totalQuantity: Subject<number> = new BehaviorSubject<number>(0);

  addToCart(theCartItem: CartItem) {
    // check if we already have the item in our cart
    let existingCartItem: CartItem | undefined = undefined;
    existingCartItem = this.cartItems.find(
      (tempCartItem) => tempCartItem.id === theCartItem.id
    );
    // check if we found it
    if (existingCartItem != undefined) {
      // increment the quantity
      existingCartItem.quantity += theCartItem.quantity;
    } else {
      // just add the item to the array
      this.cartItems.push(theCartItem);
    }

    // compute cart quantity and cart total
    this.computeCartTotals();
  }

  computeCartTotals() {
    let totalQuantityValue: number = 0;
    for (let currentCartItem of this.cartItems) {
      if (currentCartItem.quantity > 0)
        totalQuantityValue += currentCartItem.quantity;
      else {
        const index = this.cartItems.findIndex(
          (tempCartItem) => tempCartItem.id === currentCartItem.id
        );
        // to remove element from cart if item lesser then 1
        if (index !== -1) {
          this.cartItems.splice(index, 1);
        }
      }
    }

    // publish the new values ... all subscribers will receive the new data
    this.totalItems.next(this.cartItems);
    this.totalQuantity.next(totalQuantityValue);
  }

  updateItem(itemId: number, valueAdded: number) {
    let Item: CartItem | undefined = undefined;
    Item = this.cartItems.find((tempCartItem) => tempCartItem.id === itemId);
    if (Item != undefined) {
      Item.quantity += valueAdded;
    }
    this.computeCartTotals();
  }

  removeItem(id: number) {
    const index = this.cartItems.findIndex(
      (tempCartItem) => tempCartItem.id === id
    );

    if (index !== -1) {
      this.cartItems.splice(index, 1);
    }
    this.computeCartTotals();
  }
}
