import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  constructor(private httpclient:HttpClient){

  }
  ApiUrl='https://localhost:44389/api/Login'

  Postlogin(data:any){
    return this.httpclient.post(this.ApiUrl,data)
  }
  getRole(){
    return sessionStorage.getItem('role');
  }
  isadmin(){
    return this.getRole()==='admin'
  }
  
   isuser(){
    return this.getRole()==='user'
  }
}
