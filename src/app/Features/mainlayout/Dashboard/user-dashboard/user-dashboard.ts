import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { DashboardService } from '../../../../Shared/Service/dash-board-service';

import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-dashboard.html',
  styleUrls: ['./user-dashboard.css']
})
export class UserDashboard implements OnInit {

  dashboard: any = null;

  expensePieChart: any;

  incomeBarChart: any;

  constructor(
    private dashboardService: DashboardService,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) { }

  ngOnInit(): void {

    if (typeof window !== 'undefined') {

      const userId = Number(sessionStorage.getItem('userId'));

      this.loadDashboard(userId);

    }

  }

  loadDashboard(userId: number) {

    this.dashboardService.getDashboard(userId).subscribe({

      next: (response: any) => {

        console.log(response);

        this.dashboard = response;

        this.cdr.detectChanges();

        setTimeout(() => {

          this.createExpenseChart();

          this.createIncomeExpenseChart();

        }, 200);

      },

      error: (err) => {

        console.log(err);

      }

    });

  }

  createExpenseChart() {

    if (this.expensePieChart) {

      this.expensePieChart.destroy();

    }

    this.expensePieChart = new Chart("expenseChart", {

      type: 'doughnut',

      data: {

        labels: this.dashboard.categoryExpenses.map(
          (x: any) => x.categoryName
        ),

        datasets: [

          {

            data: this.dashboard.categoryExpenses.map(
              (x: any) => x.amount
            ),

            backgroundColor: [

              "#4CAF50",
              "#2196F3",
              "#FF9800",
              "#F44336",
              "#9C27B0",
              "#00BCD4",
              "#8BC34A",
              "#795548"

            ],

            borderColor: "#ffffff",

            borderWidth: 3,

            hoverOffset: 12

          }

        ]

      },

      options: {

        responsive: true,

        maintainAspectRatio: false,

        cutout: '65%',

        plugins: {

          legend: {

            position: 'right',

            labels: {

              usePointStyle: true,

              pointStyle: 'circle',

              padding: 20,

              font: {

                size: 13

              }

            }

          }

        }

      }

    });

  }

  createIncomeExpenseChart() {

    if (this.incomeBarChart) {

      this.incomeBarChart.destroy();

    }

    this.incomeBarChart = new Chart("incomeExpenseChart", {

      type: 'bar',

      data: {

        labels: this.dashboard.incomeExpenseCharts.map(
          (x: any) => x.month
        ),

        datasets: [

          {

            label: "Income",

            data: this.dashboard.incomeExpenseCharts.map(
              (x: any) => x.income
            ),

            backgroundColor: "#4CAF50",

            borderRadius: 8,

            borderSkipped: false

          },

          {

            label: "Expense",

            data: this.dashboard.incomeExpenseCharts.map(
              (x: any) => x.expense
            ),

            backgroundColor: "#F44336",

            borderRadius: 8,

            borderSkipped: false

          }

        ]

      },

      options: {

        responsive: true,

        maintainAspectRatio: false,

        plugins: {

          legend: {

            position: 'top'

          }

        },

        scales: {

          y: {

            beginAtZero: true,

            grid: {

              color: "#ececec"

            }

          },

          x: {

            grid: {

              display: false

            }

          }

        }

      }

    });

  }

  transaction() {

    this.router.navigate(['/transactions']);

  }

}