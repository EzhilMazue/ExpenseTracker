import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  constructor() {
    const darkMode = localStorage.getItem('adminDarkMode');

    if (darkMode === 'true') {
      document.body.classList.add('admin-dark');
    }
  }

  toggleDarkMode() {

    document.body.classList.toggle('admin-dark');

    const isDark = document.body.classList.contains('admin-dark');

    localStorage.setItem('adminDarkMode', isDark.toString());

  }

  isDarkMode(): boolean {

    return document.body.classList.contains('admin-dark');

  }

}