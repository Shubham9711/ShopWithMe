package com.project.shopping_WebSite.Controller;

import com.project.shopping_WebSite.DTO.Purchase;
import com.project.shopping_WebSite.DTO.PurchaseResponse;
import com.project.shopping_WebSite.Service.CheckoutService;
import org.springframework.data.rest.core.annotation.RepositoryRestResource;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin("http://localhost:4200/")
@RequestMapping("/api/checkout")
public class CheckoutController {

    private CheckoutService checkoutService;

    public CheckoutController(CheckoutService checkoutService) {
        this.checkoutService = checkoutService;
    }

    @PostMapping("/purchase")
    public PurchaseResponse placeOrder(@RequestBody Purchase purchase){
        return checkoutService.placeOrder(purchase);
    }
    }
