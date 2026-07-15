import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../../../Shared/Service/user-service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile implements OnInit {

  profile = signal<any>(null);

  editMode = false;

  editProfile: any = {};

  constructor(
    private service: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.loadProfile();

  }

  loadProfile() {

    const id = Number(sessionStorage.getItem("userId"));

    this.service.GetDataById(id).subscribe({

      next: (res) => {

        this.profile.set(res);

      },

      error: (err) => {

        console.log(err);

      }

    });

  }

  edit() {

    this.editMode = true;

    this.editProfile = {
      ...this.profile()
    };

  }

  cancel() {

    this.editMode = false;

  }

  save() {

    this.service.UpdateData(this.editProfile).subscribe({

      next: () => {

        this.profile.set({
          ...this.editProfile
        });

        this.editMode = false;

      },

      error: err => {

        console.log(err);

      }

    });

  }

  back() {

    this.router.navigate(['/userdashboard']);

  }

}