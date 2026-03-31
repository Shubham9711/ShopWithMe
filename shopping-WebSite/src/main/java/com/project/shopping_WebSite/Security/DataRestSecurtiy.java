package com.project.shopping_WebSite.Security;

import com.project.shopping_WebSite.Entity.Countries;
import com.project.shopping_WebSite.Entity.Product;
import com.project.shopping_WebSite.Entity.ProductCategory;
import com.project.shopping_WebSite.Entity.States;
import jakarta.persistence.EntityManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.rest.core.config.RepositoryRestConfiguration;
import org.springframework.data.rest.webmvc.config.RepositoryRestConfigurer;
import org.springframework.http.HttpMethod;
import org.springframework.web.servlet.config.annotation.CorsRegistry;

@Configuration
public class DataRestSecurtiy implements RepositoryRestConfigurer{

    private EntityManager entityManager;

    @Autowired
    public DataRestSecurtiy(EntityManager entityManager) {
        this.entityManager = entityManager;
    }

    @Override
    public void configureRepositoryRestConfiguration(RepositoryRestConfiguration config, CorsRegistry cors) {
        RepositoryRestConfigurer.super.configureRepositoryRestConfiguration(config, cors);

        //Methods we are disabling
        HttpMethod[] UnsupportedActions = {HttpMethod.DELETE, HttpMethod.POST, HttpMethod.PUT};
        config.getExposureConfiguration().
                forDomainType(Product.class). // Apply for Repo Product
                //Disble for single item and for collections
                        withItemExposure((metdata, httpMethods) -> httpMethods.disable(UnsupportedActions)).
                withCollectionExposure((metdata, httpMethods) -> httpMethods.disable(UnsupportedActions));

        config.getExposureConfiguration().
                forDomainType(ProductCategory.class). // Apply for Repo Product
                //Disble for single item and for collections
                        withItemExposure((metdata, httpMethods) -> httpMethods.disable(UnsupportedActions)).
                withCollectionExposure((metdata, httpMethods) -> httpMethods.disable(UnsupportedActions));

        config.getExposureConfiguration().
                forDomainType(States.class). // Apply for Repo Product
                //Disble for single item and for collections
                        withItemExposure((metdata, httpMethods) -> httpMethods.disable(UnsupportedActions)).
                withCollectionExposure((metdata, httpMethods) -> httpMethods.disable(UnsupportedActions));

        config.getExposureConfiguration().
                forDomainType(Countries.class). // Apply for Repo Product
                //Disble for single item and for collections
                        withItemExposure((metdata, httpMethods) -> httpMethods.disable(UnsupportedActions)).
                withCollectionExposure((metdata, httpMethods) -> httpMethods.disable(UnsupportedActions));

        config.exposeIdsFor(ProductCategory.class, Product.class, Countries.class, States.class);

        config.setDefaultPageSize(Integer.MAX_VALUE);
    }



}
