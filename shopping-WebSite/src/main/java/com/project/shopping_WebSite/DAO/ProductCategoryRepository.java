package com.project.shopping_WebSite.DAO;

import com.project.shopping_WebSite.Entity.ProductCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.rest.core.annotation.RepositoryRestResource;
import org.springframework.web.bind.annotation.CrossOrigin;

//For adding JSON name and path
//By adding this we dont need to make controller class for us it will make directly for us with no extra code needed
@CrossOrigin("http://localhost:4200/")
@RepositoryRestResource(collectionResourceRel = "productCategory", path = "product-Category")
public interface ProductCategoryRepository extends JpaRepository<ProductCategory,Long> {
}
