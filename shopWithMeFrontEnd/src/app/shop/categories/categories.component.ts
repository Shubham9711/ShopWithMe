import { Component, inject, OnInit } from '@angular/core';
import { category } from '../../common/category.model';
import { CategoryService } from '../../service/category.service';
import { CommonModule } from '@angular/common';
import { log } from 'console';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-categories',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css',
})
export class CategoriesComponent implements OnInit {
  private CategoryService = inject(CategoryService);
  public category?: category[];
  collapsed = false;

  ngOnInit(): void {
    this.listCategory();
  }

  listCategory() {
    this.CategoryService.CategoryList.subscribe((data) => {
      this.category = data;
    });
  }

  trackByCategory(name: string, category: any) {
    return category.categoryName;
  }

  toggleSidebar() {
    this.collapsed = !this.collapsed;
  }
}
