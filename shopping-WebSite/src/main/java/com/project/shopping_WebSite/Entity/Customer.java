package com.project.shopping_WebSite.Entity;

import jakarta.persistence.*;
import lombok.Data;

import java.util.HashSet;
import java.util.Set;

@Data
@Entity
@Table(name="customer")
public class Customer {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "first_name", length = 255, nullable = false)
    private String firstName;

    @Column(name = "last_name", length = 255, nullable = false)
    private String lastName;

    @Column(name="email",length = 255, nullable = false, unique = true)
    private String email;

    @OneToMany(mappedBy="customer",cascade = CascadeType.ALL)
    private Set<Orders> orders = new HashSet<Orders>();

    public void add(Orders order){
        if(order != null){
            if(orders == null)
                orders = new HashSet<>();
            orders.add(order);
            order.setCustomer(this);
        }

    }
}
