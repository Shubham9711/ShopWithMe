import { Injectable } from '@angular/core';
import { country } from '../common/country.model';
import { state } from '../common/states.model';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CountriesAndStatesService {

  constructor(private http:HttpClient) { }
  private CountURL:string = "http://localhost:8080/api/countries"
  private StateURL:string = "http://localhost:8080/api/states"


  get CountryList():Observable<country[]>{
    return this.http.get<GetCountryResponse>(this.CountURL).pipe(
      map(response=> response._embedded.countries)
    )
  }

  CountryBasesStatesList(cid:number):Observable<state[]>{
    return this.http.get<GetStateResponse>(this.StateURL + `/search/findByCountryId?id=${cid}`).pipe(
      map(response=> response._embedded.states)
    )
  }
}
  interface GetCountryResponse {
    _embedded :{
      countries:country[]
    }
  }

    interface GetStateResponse {
    _embedded :{
      states:state[]
    }
  }
