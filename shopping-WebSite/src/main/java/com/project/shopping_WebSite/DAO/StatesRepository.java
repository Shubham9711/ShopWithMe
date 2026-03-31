package com.project.shopping_WebSite.DAO;

import com.project.shopping_WebSite.Entity.Product;
import com.project.shopping_WebSite.Entity.States;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.data.rest.core.annotation.RepositoryRestResource;
import org.springframework.web.bind.annotation.CrossOrigin;

@CrossOrigin("http://localhost:4200/")
@RepositoryRestResource(collectionResourceRel = "states", path = "states")
public interface StatesRepository extends JpaRepository<States,Long> {
    Page<States> findByCountryId(@Param("id") long id, Pageable pageable);

}
