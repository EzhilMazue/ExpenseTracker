import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

import { ExpenseService } from '../../../../Shared/Service/expense-service';
import { CategoryService } from '../../../../Shared/Service/category-service';
import { PaymentService } from '../../../../Shared/Service/payment-service';

@Component({
  selector: 'app-expense',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './expense.html',
  styleUrls: ['./expense.css']
})
export class Expense implements OnInit {

  categories: any[] = [];
  payments: any[] = [];
  expenses: any[] = [];

  expenseForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private expenseService: ExpenseService,
    private categoryService: CategoryService,
    private paymentService: PaymentService,
    private toastr: ToastrService,
    private cdr: ChangeDetectorRef
  ) {

    this.expenseForm = this.fb.group({
      categoryId: ['', Validators.required],
      paymentId: ['', Validators.required],
      amount: ['', Validators.required],
      expenseDate: ['', Validators.required],
      description: ['']
    });

  }

  ngOnInit(): void {
    this.loadCategories();
    this.loadPayments();
    this.loadExpenses();
  }

  loadCategories() {
    this.categoryService.getCategory().subscribe({
      next: (res: any) => {
        console.log("Categories:", res);
        this.categories = res;
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  loadPayments() {
    this.paymentService.getPayment().subscribe({
      next: (res: any) => {
        console.log("Payments:", res);
        this.payments = res;
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  loadExpenses() {
    this.expenseService.getExpense().subscribe({
      next: (res: any) => {
        this.expenses = res;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  trackByExpense(index: number, item: any): number {
    return item.expenseId;
  }

  save() {

    if (this.expenseForm.invalid) {
      this.toastr.warning('Please fill all required fields');
      return;
    }

    const dto = {
      userId: Number(sessionStorage.getItem('userId')),
      categoryId: Number(this.expenseForm.get('categoryId')?.value),
      paymentId: Number(this.expenseForm.get('paymentId')?.value),
      amount: Number(this.expenseForm.get('amount')?.value),
      expenseDate: this.expenseForm.get('expenseDate')?.value,
      description: this.expenseForm.get('description')?.value
    };

    console.log("Sending DTO:", dto);

    this.expenseService.addExpense(dto).subscribe({

      next: (res: any) => {

        console.log(res);

        this.toastr.success('Expense Added Successfully');

        this.expenseForm.reset({
          categoryId: '',
          paymentId: '',
          amount: '',
          expenseDate: '',
          description: ''
        });

        this.loadExpenses();

      },

      error: (err) => {

        console.log("API Error:", err);
        console.log("Response:", err.error);

        this.toastr.error('Unable to Save Expense');

      }

    });

  }

}