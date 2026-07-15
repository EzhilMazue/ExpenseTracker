import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AdminSidebar } from './Pages/admin-sidebar/admin-sidebar';
import { Sidebar } from './Components/sidebar/sidebar';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-mainlayout',
  standalone: true,
  imports: [
    RouterOutlet,
    Sidebar,
    AdminSidebar,
     CommonModule
  ],
  templateUrl: './mainlayout.html',
  styleUrl: './mainlayout.css'
})
export class Mainlayout {

  role = signal('');

  ngOnInit() {

    if (typeof window !== 'undefined') {

      this.role.set(sessionStorage.getItem('role') ?? '');

    }

  }

}