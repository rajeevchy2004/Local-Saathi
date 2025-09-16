import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AuthService, User } from '../services/auth.service';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-provider-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './provider-dashboard.html',
  styleUrls: ['./provider-dashboard.css']
})
export class ProviderDashboard implements OnInit {
  currentUser: User | null = null;
  services: any[] = [];
  categories: any[] = [];
  showAddService = false;
  isLoading = false;
  
  newService = {
    name: '',
    description: '',
    categoryId: '',
    price: 0,
    duration: ''
  };

  constructor(
    private authService: AuthService,
    private apiService: ApiService
  ) {}

  ngOnInit() {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      if (user && user.type === 'provider') {
        this.loadProviderServices();
        this.loadCategories();
      }
    });
  }

  loadProviderServices() {
    if (!this.currentUser) return;
    
    this.apiService.getProviderServices(this.currentUser.uid).subscribe({
      next: (res) => {
        this.services = res.services || [];
      },
      error: (err) => {
        console.error('Error loading services:', err);
      }
    });
  }

  loadCategories() {
    this.apiService.getCategories().subscribe({
      next: (res) => {
        this.categories = res.categories || [];
      },
      error: (err) => {
        console.error('Error loading categories:', err);
      }
    });
  }

  addService() {
    if (!this.currentUser) return;
    
    this.isLoading = true;
    const serviceData = {
      ...this.newService,
      providerId: this.currentUser.uid
    };

    this.apiService.addProviderService(serviceData).subscribe({
      next: (res) => {
        this.isLoading = false;
        this.showAddService = false;
        this.resetForm();
        this.loadProviderServices();
        alert('Service added successfully!');
      },
      error: (err) => {
        this.isLoading = false;
        alert('Error adding service: ' + (err.error?.message || 'Please try again'));
      }
    });
  }

  resetForm() {
    this.newService = {
      name: '',
      description: '',
      categoryId: '',
      price: 0,
      duration: ''
    };
  }

  getCategoryName(categoryId: string): string {
    const category = this.categories.find(c => c.id === categoryId);
    return category ? category.name : 'Unknown';
  }
}