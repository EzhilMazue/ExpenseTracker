import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class IncomeService {

  api="https://localhost:44389/api/Income";

  constructor(private http:HttpClient) { }

  addIncome(data:any):Observable<any>{

    return this.http.post(this.api,data);

  }

}