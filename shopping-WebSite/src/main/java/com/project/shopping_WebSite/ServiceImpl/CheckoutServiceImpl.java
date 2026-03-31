package com.project.shopping_WebSite.ServiceImpl;

import com.project.shopping_WebSite.DAO.CustomerRepository;
import com.project.shopping_WebSite.DTO.Purchase;
import com.project.shopping_WebSite.DTO.PurchaseResponse;
import com.project.shopping_WebSite.Entity.Customer;
import com.project.shopping_WebSite.Entity.Orders;
import com.project.shopping_WebSite.Entity.OrderItems;
import com.project.shopping_WebSite.Service.CheckoutService;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.util.Set;
import java.util.UUID;

@Service
public class CheckoutServiceImpl implements CheckoutService {

    CustomerRepository customerRepo;

    public CheckoutServiceImpl(CustomerRepository customerRepo) {
        this.customerRepo = customerRepo;
    }

    @Override
    @Transactional
    public PurchaseResponse placeOrder(Purchase purchase) {
        //Retrieve order from dto
        Orders order = purchase.getOrder();
        //generate tracking number
        String trackingNumber = generateOrderTrackingNumer();
        order.setOrderTrackingNumber(trackingNumber);
        //populate order with order items
        Set<OrderItems> items = purchase.getOrderItems();
        items.forEach(order::add);
        //populate addresses
        order.setBillingAddress(purchase.getBillingAddress());
        order.setShippingAddress(purchase.getShippingAddress());
        //populate customer
        Customer customer = purchase.getCustomer();
        customer.add(order);

        //save to databse

        customerRepo.save(customer);

        //return a response
        return new PurchaseResponse(trackingNumber);
    }

    private String generateOrderTrackingNumer() {
        return UUID.randomUUID().toString();
    }
}
