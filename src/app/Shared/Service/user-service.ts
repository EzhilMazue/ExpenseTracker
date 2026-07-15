import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private httpclient: HttpClient) {}
  ApiUrl = 'https://localhost:44389/api/User';

  PostData(data: any) {
    return this.httpclient.post(this.ApiUrl, data);
  }

  GetData(): Observable<any[]> {
    return this.httpclient.get<any[]>(this.ApiUrl);
  }
  GetDataById(Id: number): Observable<any> {
    return this.httpclient.get<any>(`${this.ApiUrl}/${Id}`);
  }
  DeleteData(Id: number) {
    return this.httpclient.delete(`${this.ApiUrl}/${Id}`);
  }
  UpdateData(data: any): Observable<any> {
    return this.httpclient.put<any>(`${this.ApiUrl}`, data);
  }
  GetAllDashboard() {
  return this.httpclient.get<any>(
    'https://localhost:44389/api/DashBoard/GetAll'
  );
}
}
