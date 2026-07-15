import {
  AfterViewInit,
  Component,
  ElementRef,
  ViewChild
} from '@angular/core';

import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

import { LoginService } from '../../../Shared/Service/login-service';

@Component({
  standalone: true,
  selector: 'app-login-page',
  imports: [FormsModule],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css',
})
export class LoginPage implements AfterViewInit {

  logindetails = {

    Email: '',

    Password: ''

  };

  constructor(

    private router: Router,

    private service: LoginService,

    private toaster: ToastrService

  ) {}

  @ViewChild('refEmail')
  myInput?: ElementRef<HTMLInputElement>;

  ngAfterViewInit(): void {

    this.myInput?.nativeElement.focus();

  }

  login() {

    this.service.Postlogin(this.logindetails).subscribe({

      next: (response: any) => {

        console.log("FULL RESPONSE", response);

        sessionStorage.clear();

        sessionStorage.setItem("userId", String(response.userId));
        sessionStorage.setItem("userName", String(response.userName));
        sessionStorage.setItem("role", String(response.role));
        sessionStorage.setItem("token", String(response.token));

        if (response.role.toLowerCase() === "admin") {

          this.router.navigate(['/admindashboard']);

        }
        else {

          this.router.navigate(['/userdashboard']);

        }

      },

      error: (err: any) => {

        console.error(err);

        this.toaster.error("Invalid Email or Password");

      }

    });

  }

  AddUser() {

    this.router.navigate(['/adduser']);

  }

}