import { Component, OnInit, signal, ViewChild, ElementRef } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { Router } from '@angular/router';

import { UserService } from '../../../../Shared/Service/user-service';

import { AdminSidebar } from '../../Pages/admin-sidebar/admin-sidebar';

import {
  Chart,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  DoughnutController,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';

Chart.register(
  BarController,

  BarElement,

  CategoryScale,

  LinearScale,

  DoughnutController,

  ArcElement,

  Tooltip,

  Legend,
);

@Component({
  selector: 'app-admin-dashboard',

  standalone: true,

  imports: [CommonModule, FormsModule, AdminSidebar],

  templateUrl: './admin-dashboard.html',

  styleUrl: './admin-dashboard.css',
})
export class AdminDashboard implements OnInit {
  adminName = signal('');

  today = signal(new Date());

  searchText = signal('');

  // Income Expense Chart

  @ViewChild('dashboardChart')
  dashboardChart!: ElementRef<HTMLCanvasElement>;

  // Category Chart

  @ViewChild('categoryChart')
  categoryChart!: ElementRef<HTMLCanvasElement>;

  incomeExpenseChart!: Chart;

  categoryExpenseChart!: Chart;

  dashboard = signal<any>({
    totalUsers: 0,
    totalTransactions: 0,
    totalIncome: 0,
    totalExpense: 0,
    totalCategories: 0,
    activeUsers: 0,
    users: [],
    incomeExpenseCharts: [],
    categoryExpenses: [],
  });
  users = signal<any[]>([]);

  filteredUsers = signal<any[]>([]);

  paginatedUsers = signal<any[]>([]);

  pageSize = 5;

  currentPage = 1;

  totalPages = 0;

  constructor(
    private userService: UserService,

    private router: Router,
  ) {}

  ngOnInit(): void {
    this.adminName.set(sessionStorage.getItem('userName') || 'Admin');

    this.loadDashboard();
  }

  loadDashboard() {
    this.userService

      .GetAllDashboard()

      .subscribe({
        next: (res: any) => {
          console.log(
            'Dashboard Data',

            res,
          );

         this.dashboard.set({
  totalUsers: res.totalUsers ?? 0,
  totalTransactions: res.totalTransactions ?? 0,

  totalIncome: res.totalIncome ?? 0,
  totalExpense: res.totalExpense ?? 0,

  totalCategories: res.totalCategories ?? 0,
  activeUsers: res.activeUsers ?? 0,

  users: res.users ?? [],
  incomeExpenseCharts: res.incomeExpenseCharts ?? [],
  categoryExpenses: res.categoryExpenses ?? [],
});

          this.users.set(res.users ?? []);

          this.filteredUsers.set(res.users ?? []);

          this.calculatePagination();

          setTimeout(() => {
            this.createIncomeExpenseChart();

            this.createCategoryChart();
          }, 200);
        },

        error: (err) => {
          console.log(
            'Dashboard Error',

            err,
          );
        },
      });
  }
  createIncomeExpenseChart() {
    if (this.incomeExpenseChart) {
      this.incomeExpenseChart.destroy();
    }

    this.incomeExpenseChart = new Chart(
      this.dashboardChart.nativeElement,

      {
        type: 'bar',

        data: {
          labels: [
            'Jan',

            'Feb',

            'Mar',

            'Apr',

            'May',

            'Jun',

            'Jul',

            'Aug',

            'Sep',

            'Oct',

            'Nov',

            'Dec',
          ],

          datasets: [
            {
              label: 'Income',

              data: this.dashboard().incomeExpenseCharts.map((x: any) => x.income),

              backgroundColor: '#2563eb',
            },

            {
              label: 'Expense',

              data: this.dashboard().incomeExpenseCharts.map((x: any) => x.expense),

              backgroundColor: '#ef4444',
            },
          ],
        },

        options: {
          responsive: true,

          maintainAspectRatio: false,

          plugins: {
            legend: {
              position: 'bottom',
            },
          },
        },
      },
    );
  }

  createCategoryChart() {
    if (this.categoryExpenseChart) {
      this.categoryExpenseChart.destroy();
    }

    this.categoryExpenseChart = new Chart(
      this.categoryChart.nativeElement,

      {
        type: 'doughnut',

        data: {
          labels: this.dashboard().categoryExpenses.map((x: any) => x.categoryName),

          datasets: [
            {
              data: this.dashboard().categoryExpenses.map((x: any) => x.amount),

              backgroundColor: ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#9333ea', '#06b6d4'],

              borderWidth: 2,
            },
          ],
        },

        options: {
          responsive: true,

          maintainAspectRatio: false,

          plugins: {
            legend: {
              position: 'bottom',
            },
          },
        },
      },
    );
  }

  calculatePagination() {
    this.totalPages = Math.ceil(this.filteredUsers().length / this.pageSize);

    if (this.totalPages === 0) {
      this.paginatedUsers.set([]);

      return;
    }

    this.changePage(1);
  }

  changePage(page: number) {
    if (page < 1 || page > this.totalPages) {
      return;
    }

    this.currentPage = page;

    const start = (this.currentPage - 1) * this.pageSize;

    const end = start + this.pageSize;

    this.paginatedUsers.set(
      this.filteredUsers()

        .slice(
          start,

          end,
        ),
    );
  }

  searchUser() {
    const value = this.searchText()

      .trim()

      .toLowerCase();

    if (!value) {
      this.filteredUsers.set(this.users());

      this.calculatePagination();

      return;
    }

    const filtered = this.users()

      .filter(
        (user) =>
          (user.userName ?? '')

            .toLowerCase()

            .includes(value) ||
          (user.email ?? '')

            .toLowerCase()

            .includes(value) ||
          (user.role ?? '')

            .toLowerCase()

            .includes(value),
      );

    this.filteredUsers.set(filtered);

    this.calculatePagination();
  }

  viewUser(id: number) {
    this.router.navigate(['/adminviewuser', id]);
  }

  deleteUser(id: number) {
    const result = confirm('Are you sure you want to delete this user?');

    if (!result) {
      return;
    }

    this.userService

      .DeleteData(id)

      .subscribe({
        next: () => {
          alert('User deleted successfully');

          this.loadDashboard();
        },

        error: (err) => {
          console.log(err);

          alert('Unable to delete user');
        },
      });
  }
}
