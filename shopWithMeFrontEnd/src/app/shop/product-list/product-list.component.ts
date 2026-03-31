import { Component, EventEmitter, inject,NgModule,OnInit, Output } from '@angular/core';
import { ProductService } from '../../service/product.service';
import { product } from '../../common/product.model';
import { ActivatedRoute, ParamMap, Params, Route, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AlertComponent } from '../../common/alert/alert.component';
import {NgbModule} from '@ng-bootstrap/ng-bootstrap'
import { CartService } from '../../service/cart.service';
import { CartItem } from '../../common/cartItem.model';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule,AlertComponent,NgbModule],
  standalone:true,
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent implements OnInit{

    private productService = inject(ProductService);
    private activatedRoute = inject(ActivatedRoute);
    private cartService = inject(CartService);
    private route = inject(Router);
    public products: product[] = [];
    public dataLoaded = false;
    public pageNumber: number = 1;
    public pageSize: number = 10;
    public pageElements: number = 0;
    err:string = "No Products Found";
    previousCid: number = 1;
    previousKeyword: string = "";
    numberofProducts:number = 0;

  ngOnInit():void{
    
    this.activatedRoute.params.subscribe(
      params => {
        this.listProducts();
      }
    )
    }

  listProducts() {
    this.dataLoaded = false;
    const hasCid:boolean = this.activatedRoute.snapshot.paramMap.has('id');
    const haskeyword:boolean = this.activatedRoute.snapshot.paramMap.has('keyword');
    if(haskeyword){
      const name = this.activatedRoute.snapshot.paramMap.get('keyword');
      if(name){
        if(this.previousKeyword != name)
          this.pageNumber = 1;
        this.previousKeyword = name;
        this.productService.productListByName(
                                name,
                                this.pageNumber -1,
                                this.pageSize).subscribe(      
          data => {  
            this.products = data._embedded.products;
            this.pageNumber = data.page.number + 1;
            this.pageSize = data.page.size;
            this.pageElements = data.page.totalElements
            this.dataLoaded = true;
          }
        );
      }
    }
    else if(hasCid){        
        const cid = this.activatedRoute.snapshot.paramMap.get('id');
        if(cid){
          if(this.previousCid != +cid)
            this.pageNumber = 1;
          this.previousCid = +cid;
           this.productService.getProductsPaginationSupported(
                                +cid,
                                this.pageNumber -1,
                                this.pageSize).subscribe(
                                          data => {  
                                            this.products = data._embedded.products;
                                            this.pageNumber = data.page.number + 1;
                                            this.pageSize = data.page.size;
                                            this.pageElements = data.page.totalElements
                                            this.dataLoaded = true;
                                          }
          );


          // this.productService.productListById(+cid).subscribe(
          
          //   data => {  
          //     this.products = data;
          //     this.dataLoaded = true;
          //   }
          // );
        }
    }else{
      this.productService.getproductList(this.pageNumber -1 , this.pageSize).subscribe(
        data => {
          this.products = data._embedded.products;
            this.pageNumber = data.page.number + 1;
            this.pageSize = data.page.size;
            this.pageElements = data.page.totalElements
          this.dataLoaded = true;
        }
      )
    }
  }

  updatePagination(size : string) {
    this.pageSize = +size;
    this.pageNumber = 1;
    this.listProducts();
  }

  onHandleError(){
    this.route.navigate([`../`]);
  }

  onClick(id:number){
     this.route.navigate(["shop/products" ,id]);
  }

  addToCart(prod:product){
      this.cartService.addToCart(new CartItem(prod));
  }
  
}
