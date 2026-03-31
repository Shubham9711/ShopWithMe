import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { product } from '../common/product.model';
import { log } from 'console';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  //Another way of injecting using injection signals
  // private http = inject(HttpClient);
  constructor(private http:HttpClient) { }
  private baseURL:string = "http://localhost:8080/api/products"

  getproductList(page:number,pageSize:number):Observable<GetResponse>{
    return this.http.get<GetResponse>(`${this.baseURL}?page=${page}&size=${pageSize}`)
  }

  productListById(cid:number):Observable<GetResponse>{
    const url:string = `${this.baseURL}/search/findByCategoryId?id=${cid}` 
    let data = this.getProducts(url)
    return data
  }

  
  productListByName(name:String,page:number,pageSize:number):Observable<GetResponse>{
    const url:string = `${this.baseURL}/search/findByNameContaining?name=${name}&page=${page}&size=${pageSize}` 
    let data = this.getProducts(url)
    return data
  }
  

  productById(pid:number):Observable<product>{
    const url:string = `${this.baseURL}/${pid}` 
    let data = this.http.get<product>(url).pipe(
      map(response => response)
    );
    return data
  }

  getProductsPaginationSupported(cid:number,page:number,pageSize:number):Observable<GetResponse>{
    const url:string = `${this.baseURL}/search/findByCategoryId?id=${cid}&page=${page}&size=${pageSize}` 
    let data = this.http.get<GetResponse>(url);
    return data
  }

  private getProducts(url: string) {
    return this.http.get<GetResponse>(url)
  }

}
  interface GetResponse {
    _embedded :{
      products:product[]
    },
    page: { 
      size: number, 
      totalElements: number, 
      totalPages: number, 
      number: number 
    }
  }
 