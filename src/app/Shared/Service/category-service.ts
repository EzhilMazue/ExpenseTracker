import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  constructor(private http: HttpClient) {}

  api = "https://localhost:44389/api/Category";

  getCategory() {
  return this.http.get(this.api);
}

 addCategory(data:any): Observable<any>{

    return this.http.post(this.api,data);

  }


  updateCategory(data:any): Observable<any>{

    return this.http.put(this.api,data);

  }


  deleteCategory(id:number): Observable<any>{

    return this.http.delete(`${this.api}/${id}`);

  }
}
