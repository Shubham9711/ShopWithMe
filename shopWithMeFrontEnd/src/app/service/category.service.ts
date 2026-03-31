import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { product } from '../common/product.model';
import { category } from '../common/category.model';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  //Another way of injecting using injection signals
  // private http = inject(HttpClient);
  constructor(private http:HttpClient) { }
  private baseURL:string = "http://localhost:8080/api/product-Category"

  get CategoryList():Observable<category[]>{
    return this.http.get<GetResponse>(this.baseURL).pipe(
      map(response=>response._embedded.productCategory)
    )
  }
}
  interface GetResponse {
    _embedded :{
      productCategory:category[]
    }
  }
 