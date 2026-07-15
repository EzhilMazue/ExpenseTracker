import { Component, OnInit } from '@angular/core';
import { UserService } from '../../../../Shared/Service/user-service';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-user',
  imports: [ReactiveFormsModule],
  templateUrl: './add-user.html',
  styleUrl: './add-user.css',
})
export class AddUser implements OnInit {
  constructor(
    private service: UserService,
    private fb: FormBuilder,
    private router: Router,
  ) {}

  UserForm: FormGroup = new FormGroup({});
  ngOnInit(): void {
    this.UserForm = this.fb.group({
      UserName: [''],
      Password: [''],
      Email: [''],
      InitialBalance: [''],
      Role: [''],
      CreatedDate: [''],
    });
  }

  submit() {
    console.log(this.UserForm.value);
    this.service.PostData(this.UserForm.value).subscribe({
      next: (data: any) => {
        alert('Submitted SuccessFully');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.log('Status:', err.status);
        console.log('Error:', err.error);
        console.log('Full:', err);
      },
    });
  }
}
