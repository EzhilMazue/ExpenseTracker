import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

import { UserService } from '../../../../Shared/Service/user-service';
import { DashboardService } from '../../../../Shared/Service/dash-board-service';

@Component({
  selector: 'app-admin-view-user',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-view-user.html',
  styleUrl: './admin-view-user.css',
})
export class AdminViewUser implements OnInit {
  private route = inject(ActivatedRoute);

  private userService = inject(UserService);

  private dashboardService = inject(DashboardService);

  private router = inject(Router);

  user = signal<any>({});

  dashboard = signal<any>({});

  userId = 0;

  ngOnInit(): void {
    this.userId = Number(this.route.snapshot.paramMap.get('id'));

    this.loadUser();

    this.loadDashboard();
  }

  loadUser() {
    this.userService.GetDataById(this.userId).subscribe({
      next: (res) => {
        this.user.set(res);
      },

      error: (err) => {
        console.log(err);
      },
    });
  }

  loadDashboard() {
    this.dashboardService.getDashboard(this.userId).subscribe({
      next: (res) => {
        this.dashboard.set(res);
      },

      error: (err) => {
        console.log(err);
      },
    });
  }

  back() {
    this.router.navigate(['/admindashboard']);
  }
}
