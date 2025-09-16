import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import servicesData from '../data/services.json';

@Component({
  selector: 'app-all-services',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './all-services.html',
  styleUrls: ['./all-services.css']
})
export class AllServices implements OnInit {
  allServices: any[] = [];
  filteredServices: any[] = [];
  selectedCategory: string = 'all';
  categories: any[] = [];
  searchQuery: string = '';

  constructor(private router: Router) {}

  ngOnInit() {
    this.loadAllServices();
    this.categories = servicesData.categories;
  }

  loadAllServices() {
    this.allServices = [];
    servicesData.categories.forEach(category => {
      category.services.forEach(service => {
        this.allServices.push({
          ...service,
          categoryId: category.id,
          categoryName: category.name,
          categoryIcon: category.icon
        });
      });
    });
    this.filteredServices = [...this.allServices];
  }

  filterByCategory(categoryId: string) {
    this.selectedCategory = categoryId;
    this.applyFilters();
  }

  onSearch() {
    this.applyFilters();
  }

  applyFilters() {
    let filtered = [...this.allServices];
    
    // Filter by category
    if (this.selectedCategory !== 'all') {
      filtered = filtered.filter(service => service.categoryId === this.selectedCategory);
    }
    
    // Filter by search query
    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase();
      filtered = filtered.filter(service => 
        service.name.toLowerCase().includes(query) ||
        service.description.toLowerCase().includes(query) ||
        service.categoryName.toLowerCase().includes(query)
      );
    }
    
    this.filteredServices = filtered;
  }

  resetFilters() {
    this.selectedCategory = 'all';
    this.searchQuery = '';
    this.filteredServices = [...this.allServices];
  }

  getCategoryName(): string {
    const category = this.categories.find(cat => cat.id === this.selectedCategory);
    return category ? category.name : '';
  }

  getPopularServices() {
    return this.allServices
      .sort((a, b) => b.providers.length - a.providers.length)
      .slice(0, 6);
  }

  onServiceClick(service: any) {
    this.router.navigate(['/providers', service.categoryId, service.id]);
  }

  getAverageRating(providers: any[]): number {
    if (providers.length === 0) return 0;
    const sum = providers.reduce((acc, provider) => acc + provider.rating, 0);
    return Math.round((sum / providers.length) * 10) / 10;
  }
}