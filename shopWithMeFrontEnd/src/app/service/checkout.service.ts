import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { purchase } from '../common/purchase.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CheckoutService {
  private purchaseURL = 'http://localhost:8080/api/checkout/purchase';
  private httpClient = inject(HttpClient);

  constructor() {}

  placeOrder(purchase: purchase): Observable<any> {
    return this.httpClient.post<purchase>(this.purchaseURL, purchase);
  }
}
