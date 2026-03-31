package com.project.shopping_WebSite.Service;


import com.project.shopping_WebSite.DTO.Purchase;
import com.project.shopping_WebSite.DTO.PurchaseResponse;

public interface CheckoutService {
    PurchaseResponse placeOrder(Purchase purchase);

}
