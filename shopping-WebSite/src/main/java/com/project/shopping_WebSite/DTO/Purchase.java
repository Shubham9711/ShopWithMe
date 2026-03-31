package com.project.shopping_WebSite.DTO;

import com.project.shopping_WebSite.Entity.Address;
import com.project.shopping_WebSite.Entity.Customer;
import com.project.shopping_WebSite.Entity.Orders;
import com.project.shopping_WebSite.Entity.OrderItems;
import lombok.Data;

import java.util.HashSet;
import java.util.Set;

@Data
public class Purchase {

    private Customer customer;
    private Address shippingAddress;
    private Address billingAddress;
    private Orders order;
    private Set<OrderItems> orderItems = new HashSet<>();;
}
