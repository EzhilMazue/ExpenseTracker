import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { IncomeService } from '../../../../Shared/Service/income-service';

@Component({
  selector: 'app-income',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './income.html',
  styleUrls: ['./income.css']
})
export class Income {

  incomeForm: any;

  constructor(
    private fb: FormBuilder,
    private service: IncomeService,
    private router: Router,
    private toastr: ToastrService
  ) {

    this.incomeForm = this.fb.group({
      source: ['', Validators.required],
      amount: ['', Validators.required],
      incomeDate: ['', Validators.required],
      description: ['']
    });

  }
  

  save(){

    if(this.incomeForm.invalid){

      this.toastr.warning("Fill all required fields");

      return;

    }
    const id = sessionStorage.getItem('userId');

console.log("Session UserId =", id);


    const dto={

      userId:Number(sessionStorage.getItem('userId')),

      source:this.incomeForm.value.source,

      amount:Number(this.incomeForm.value.amount),

      incomeDate:this.incomeForm.value.incomeDate,

      description:this.incomeForm.value.description

    };

    this.service.addIncome(dto).subscribe({

      next:()=>{
        console.log(sessionStorage.getItem('userId'));

        this.toastr.success("Income Added Successfully");

        this.router.navigate(['/userdashboard']);

      },

      error:()=>{

        this.toastr.error("Unable to Save");

      }

    });

  }

}