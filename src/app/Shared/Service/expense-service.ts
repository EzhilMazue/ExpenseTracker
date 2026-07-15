import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";

@Injectable({
  providedIn: 'root'
})
export class ExpenseService {

  constructor(private http: HttpClient) {}

  api = "https://localhost:44389/api/Expense";

  addExpense(data: any) {
    return this.http.post(this.api, data);
  }

  getExpense() {
    return this.http.get(this.api);
  }

  getExpenseById(id: number) {
    return this.http.get(`${this.api}/${id}`);
  }

  updateExpense(data: any) {
    return this.http.put(this.api, data);
  }

  deleteExpense(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }

}