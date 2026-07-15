import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root',
})
export class PaymentService {

  api="https://localhost:44389/api/Payment";

  constructor(private http:HttpClient) { }

  getPayment() {
  return this.http.get(this.api);
}

  addPayment(data:any): Observable<any>{

    return this.http.post(this.api,data);

  }




  updatePayment(data:any): Observable<any>{

    return this.http.put(this.api,data);

  }




  deletePayment(id:number): Observable<any>{

    return this.http.delete(`${this.api}/${id}`);

  }
}
