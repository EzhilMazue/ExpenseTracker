import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
  FormsModule,
} from '@angular/forms';

import { ToastrService } from 'ngx-toastr';
import { RouterLink } from '@angular/router';

import { CategoryService } from '../../../../Shared/Service/category-service';
import { PaymentService } from '../../../../Shared/Service/payment-service';
import { IncomeService } from '../../../../Shared/Service/income-service';
import { ExpenseService } from '../../../../Shared/Service/expense-service';
import { TransactionService } from '../../../../Shared/Service/transaction-service';

@Component({
  selector: 'app-transaction',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, RouterLink],
  templateUrl: './transactions.html',
  styleUrls: ['./transactions.css'],
})
export class Transactions implements OnInit {
  showForm = false;

  transactionForm!: FormGroup;

  // Signals
  categories = signal<any[]>([]);
  payments = signal<any[]>([]);
  transactions = signal<any[]>([]);
  filteredTransactions = signal<any[]>([]);

  // Pagination
  pageSize = 5;

  currentPage = signal(1);

  totalPages = signal(0);

  paginatedTransactions = signal<any[]>([]);

  // Filter Variables
  fromDate = '';
  toDate = '';
  selectedType = 'All';

  constructor(
    private fb: FormBuilder,
    private categoryService: CategoryService,
    private paymentService: PaymentService,
    private incomeService: IncomeService,
    private expenseService: ExpenseService,
    private transactionService: TransactionService,
    private toastr: ToastrService,
  ) {
    this.transactionForm = this.fb.group({
      transactionType: ['Expense', Validators.required],

      source: [''],

      categoryId: [''],

      paymentId: [''],

      amount: ['', Validators.required],

      transactionDate: ['', Validators.required],

      description: [''],
    });
  }

  ngOnInit(): void {
    this.loadCategories();

    this.loadPayments();

    this.loadTransactions();
  }

  loadCategories(): void {
    this.categoryService.getCategory().subscribe({
      next: (res: any) => {
        this.categories.set(res);
      },

      error: (err) => {
        console.log(err);
      },
    });
  }

  loadPayments(): void {
    this.paymentService.getPayment().subscribe({
      next: (res: any) => {
        this.payments.set(res);
      },

      error: (err) => {
        console.log(err);
      },
    });
  }

  loadTransactions(): void {
    const userId = Number(sessionStorage.getItem('userId'));

    this.transactionService.getTransactions(userId).subscribe({
      next: (res: any) => {
        this.transactions.set(res);

        this.filteredTransactions.set(res);

        this.calculatePagination();
      },

      error: (err) => {
        console.log(err);
      },
    });
  }
  applyFilter(): void {
    let data = [...this.transactions()];

    // Type Filter
    if (this.selectedType !== 'All') {
      data = data.filter((x) => x.type === this.selectedType);
    }

    // From Date
    if (this.fromDate) {
      const from = new Date(this.fromDate);

      data = data.filter((x) => new Date(x.date) >= from);
    }

    // To Date
    if (this.toDate) {
      const to = new Date(this.toDate);

      to.setHours(23, 59, 59, 999);

      data = data.filter((x) => new Date(x.date) <= to);
    }

    this.filteredTransactions.set(data);

    this.calculatePagination();
  }

  clearFilter(): void {
    this.fromDate = '';

    this.toDate = '';

    this.selectedType = 'All';

    this.filteredTransactions.set(this.transactions());

    this.calculatePagination();
  }

  openForm(): void {
    this.showForm = true;
  }

  closeForm(): void {
    this.showForm = false;

    this.transactionForm.reset({
      transactionType: 'Expense',

      source: '',

      categoryId: '',

      paymentId: '',

      amount: '',

      transactionDate: '',

      description: '',
    });
  }
  save(): void {
    if (this.transactionForm.invalid) {
      this.toastr.warning('Please fill all required fields');

      return;
    }

    const type = this.transactionForm.value.transactionType;

    if (type === 'Income') {
      const incomeDto = {
        userId: Number(sessionStorage.getItem('userId')),

        source: this.transactionForm.value.source,

        amount: Number(this.transactionForm.value.amount),

        incomeDate: this.transactionForm.value.transactionDate,

        description: this.transactionForm.value.description,
      };

      this.incomeService.addIncome(incomeDto).subscribe({
        next: () => {
          this.toastr.success('Income Added Successfully');

          this.closeForm();

          this.loadTransactions();
        },

        error: (err) => {
          console.log(err);

          this.toastr.error('Unable to Save Income');
        },
      });
    } else {
      // Calculate current balance
      let totalIncome = 0;
      let totalExpense = 0;

      this.transactions().forEach((t: any) => {
        if (t.type === 'Income') {
          totalIncome += Number(t.amount);
        } else if (t.type === 'Expense') {
          totalExpense += Number(t.amount);
        }
      });

      const currentBalance = totalIncome - totalExpense;

      const expenseAmount = Number(this.transactionForm.value.amount);

      // No balance available
      if (currentBalance <= 0) {
        this.toastr.error('Insufficient Balance! Please add income first.');

        return;
      }

      // Expense greater than balance
      if (expenseAmount > currentBalance) {
        this.toastr.error(`Only ₹${currentBalance} balance is available.`);

        return;
      }

      const expenseDto = {
        userId: Number(sessionStorage.getItem('userId')),

        categoryId: Number(this.transactionForm.value.categoryId),

        paymentId: Number(this.transactionForm.value.paymentId),

        amount: expenseAmount,

        expenseDate: this.transactionForm.value.transactionDate,

        description: this.transactionForm.value.description,
      };

      this.expenseService.addExpense(expenseDto).subscribe({
        next: () => {
          this.toastr.success('Expense Added Successfully');

          this.closeForm();

          this.loadTransactions();
        },

        error: (err) => {
          console.log(err);

          this.toastr.error('Unable to Save Expense');
        },
      });
    }
  }

  calculatePagination() {
    const total = Math.ceil(this.filteredTransactions().length / this.pageSize);

    this.totalPages.set(total);

    this.changePage(1);
  }

  changePage(page: number) {
    if (page < 1 || page > this.totalPages()) {
      return;
    }

    this.currentPage.set(page);

    const start = (page - 1) * this.pageSize;

    const end = start + this.pageSize;

    this.paginatedTransactions.set(this.filteredTransactions().slice(start, end));
  }
}
