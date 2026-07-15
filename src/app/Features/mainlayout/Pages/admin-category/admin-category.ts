import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { CategoryService } from '../../../../Shared/Service/category-service';

@Component({
  selector: 'app-admin-category',

  standalone: true,

  imports: [CommonModule, FormsModule],

  templateUrl: './admin-category.html',

  styleUrl: './admin-category.css',
})
export class AdminCategory implements OnInit {
  categories = signal<any[]>([]);

  category = signal<any>({
    categoryId: 0,

    categoryName: '',

    type: '',

    categoryDescription: '',
  });

  isEdit = signal(false);

  constructor(private service: CategoryService) {}

  ngOnInit() {
    this.loadCategories();
  }

  loadCategories() {
    this.service.getCategory().subscribe({
      next: (res:any) => {
        this.categories.set(res);
      },

      error: (err) => {
        console.log(err);
      },
    });
  }

  saveCategory() {
    if (this.isEdit()) {
      this.service.updateCategory(this.category()).subscribe({
        next: () => {
          alert('Category Updated');

          this.clear();

          this.loadCategories();
        },
      });
    } else {
      this.service.addCategory(this.category()).subscribe({
        next: () => {
          alert('Category Added');

          this.clear();

          this.loadCategories();
        },
      });
    }
  }

  editCategory(data: any) {
    this.category.set({ ...data });

    this.isEdit.set(true);
  }

  deleteCategory(id: number) {
    if (confirm('Delete this category?')) {
      this.service.deleteCategory(id).subscribe({
        next: () => {
          alert('Deleted');

          this.loadCategories();
        },
      });
    }
  }

  clear() {
    this.category.set({
      categoryId: 0,

      categoryName: '',

      type: '',

      categoryDescription: '',
    });

    this.isEdit.set(false);
  }
}
