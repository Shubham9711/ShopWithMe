package com.project.shopping_WebSite.DTO;

import lombok.Data;

@Data
public class PurchaseResponse {

    //lombok will only generate constructor for final fields or add @nonNull over field
    private final String orderTrackingNumber;
}
