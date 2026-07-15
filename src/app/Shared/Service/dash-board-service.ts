import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  private http = inject(HttpClient);

  api = 'https://localhost:44389/api/Dashboard';

  getDashboard(userId: number): Observable<any> {

    return this.http.get<any>(`${this.api}/${userId}`);

  }

}