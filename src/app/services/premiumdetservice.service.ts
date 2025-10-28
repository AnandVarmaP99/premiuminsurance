import { HttpClient, HttpHeaders,JsonpInterceptor } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Premiumdetails } from '../models/premiumdetails';

@Injectable({
  providedIn: 'root'
})
export class PremiumdetserviceService {

   httpClient=inject(HttpClient);
  constructor() { }

  addPremiumCustomer(premToAdd:Premiumdetails)
  {
    let premJson=JSON.stringify(premToAdd);
    let premHeaders=new HttpHeaders({'Content-Type':'application/json'});
    return this.httpClient.post<boolean>('https://localhost:7157/api/premiumdet/add',premJson,{headers:premHeaders});
  }
  getAddedPremiums()
  {
    return this.httpClient.get<Premiumdetails[]>('https://localhost:7157/api/premiumdet/getall');
  }

}
