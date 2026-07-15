import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {

  api = "https://localhost:44389/api/Transaction";

  constructor(private http: HttpClient) { }

  getTransactions(userId: number): Observable<any> {

    return this.http.get(`${this.api}/${userId}`);

  }

}