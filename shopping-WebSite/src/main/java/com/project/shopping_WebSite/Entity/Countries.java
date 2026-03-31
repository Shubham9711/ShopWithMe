package com.project.shopping_WebSite.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.Set;

@Entity
@Table(name = "countries")
@Getter
@Setter
public class Countries {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "name", nullable = false, length = 100)
    private String countryName;

    @Column(name = "iso3", nullable = false, length = 10)
    private String isoCode;

    @OneToMany(cascade = CascadeType.ALL, mappedBy = "country")
    private Set<States> states;
}
