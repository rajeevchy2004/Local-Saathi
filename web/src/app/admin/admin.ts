import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { ApiService } from '../services/api.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './admin.html',
  styleUrls: ['./admin.css']
})
export class Admin implements OnInit {
  activeTab = 'dashboard';
  
  // Dashboard stats
  stats = {
    totalUsers: 0,
    totalProviders: 0,
    totalServices: 0,
    totalBookings: 0,
    pendingProviders: 0,
    revenue: 0
  };

  // Data arrays
  users: any[] = [];
  providers: any[] = [];
  services: any[] = [];
  categories: any[] = [];
  bookings: any[] = [];

  // Forms
  newCategory = { name: '', description: '', icon: '', isActive: true };
  newService = { name: '', description: '', categoryId: '', basePrice: 0, duration: '', isActive: true };
  newUser = { name: '', email: '', password: '' };
  newProvider = { name: '', email: '', password: '', address: '', services: [], idProofType: 'aadhar', status: 'pending' };
  
  // Modal states
  showAddUserModal = false;
  showAddProviderModal = false;
  editingUser: any = null;
  editingProvider: any = null;
  editingCategory: any = null;
  editingService: any = null;

  constructor(
    private apiService: ApiService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadDashboardData();
  }

  setActiveTab(tab: string) {
    this.activeTab = tab;
    this.loadTabData(tab);
  }

  loadDashboardData() {
    // Load all data for dashboard
    this.loadCategories();
    this.loadServices();
    this.generateMockData();
  }

  loadTabData(tab: string) {
    switch(tab) {
      case 'categories':
        this.loadCategories();
        break;
      case 'services':
        this.loadServices();
        break;
    }
  }

  loadCategories() {
    this.apiService.getCategories().subscribe({
      next: (res) => {
        this.categories = res.categories || [];
        this.stats.totalServices = this.categories.length;
      },
      error: (err) => console.error('Error loading categories:', err)
    });
  }

  loadServices() {
    this.apiService.getServices().subscribe({
      next: (res) => {
        this.services = res.services || [];
      },
      error: (err) => console.error('Error loading services:', err)
    });
  }

  generateMockData() {
    // Load real users and providers from Firebase
    this.loadUsers();
    this.loadProviders();
    
    // Mock data for demonstration
    this.stats = {
      totalUsers: this.users.length,
      totalProviders: this.providers.length,
      totalServices: this.categories.length,
      totalBookings: 234,
      pendingProviders: this.providers.filter(p => p.status === 'pending').length,
      revenue: 45600
    };

    this.bookings = [
      { id: 1, user: 'John Doe', provider: 'ABC Services', service: 'Plumbing', amount: 500, status: 'completed', date: '2024-01-25' },
      { id: 2, user: 'Jane Smith', provider: 'XYZ Repairs', service: 'Electrical', amount: 800, status: 'pending', date: '2024-01-26' }
    ];
  }

  loadUsers() {
    // Mock loading - in real app, load from Firebase
    this.users = [
      { id: 1, name: 'John Doe', email: 'john@example.com', joinDate: '2024-01-15', status: 'active' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com', joinDate: '2024-01-20', status: 'active' }
    ];
  }

  loadProviders() {
    // Mock loading - in real app, load from Firebase
    this.providers = [
      { id: 1, name: 'ABC Services', email: 'abc@example.com', status: 'pending', services: ['Plumbing'], joinDate: '2024-01-10', address: '123 Main St', idProofType: 'aadhar' },
      { id: 2, name: 'XYZ Repairs', email: 'xyz@example.com', status: 'approved', services: ['Electrical'], joinDate: '2024-01-12', address: '456 Oak Ave', idProofType: 'pan' }
    ];
  }

  addCategory() {
    this.apiService.createCategory(this.newCategory).subscribe({
      next: (res) => {
        alert('Category added successfully!');
        this.newCategory = { name: '', description: '', icon: '', isActive: true };
        this.loadCategories();
      },
      error: (err) => alert('Error adding category: ' + (err.error?.message || 'Please try again'))
    });
  }

  addService() {
    this.apiService.createService(this.newService).subscribe({
      next: (res) => {
        alert('Service added successfully!');
        this.newService = { name: '', description: '', categoryId: '', basePrice: 0, duration: '', isActive: true };
        this.loadServices();
      },
      error: (err) => alert('Error adding service: ' + (err.error?.message || 'Please try again'))
    });
  }

  editCategory(category: any) {
    this.editingCategory = { ...category };
  }

  saveCategory() {
    this.apiService.updateCategory(this.editingCategory.id, this.editingCategory).subscribe({
      next: (res) => {
        alert('Category updated successfully!');
        this.editingCategory = null;
        this.loadCategories();
      },
      error: (err) => alert('Error updating category: ' + (err.error?.message || 'Please try again'))
    });
  }

  deleteCategory(categoryId: string) {
    if (confirm('Are you sure you want to delete this category?')) {
      this.apiService.deleteCategory(categoryId).subscribe({
        next: (res) => {
          alert('Category deleted successfully!');
          this.loadCategories();
        },
        error: (err) => alert('Error deleting category: ' + (err.error?.message || 'Please try again'))
      });
    }
  }

  editService(service: any) {
    this.editingService = { ...service };
  }

  saveService() {
    this.apiService.updateService(this.editingService.id, this.editingService).subscribe({
      next: (res) => {
        alert('Service updated successfully!');
        this.editingService = null;
        this.loadServices();
      },
      error: (err) => alert('Error updating service: ' + (err.error?.message || 'Please try again'))
    });
  }

  deleteService(serviceId: string) {
    if (confirm('Are you sure you want to delete this service?')) {
      this.apiService.deleteService(serviceId).subscribe({
        next: (res) => {
          alert('Service deleted successfully!');
          this.loadServices();
        },
        error: (err) => alert('Error deleting service: ' + (err.error?.message || 'Please try again'))
      });
    }
  }

  approveProvider(providerId: number) {
    // Mock approval
    const provider = this.providers.find(p => p.id === providerId);
    if (provider) {
      provider.status = 'approved';
      alert('Provider approved successfully!');
    }
  }

  rejectProvider(providerId: number) {
    // Mock rejection
    const provider = this.providers.find(p => p.id === providerId);
    if (provider) {
      provider.status = 'rejected';
      alert('Provider rejected!');
    }
  }

  addUser() {
    const userData = {
      ...this.newUser,
      uid: 'user-' + Date.now(),
      type: 'user',
      createdAt: new Date(),
      status: 'active'
    };

    this.apiService.signup(userData).subscribe({
      next: (res) => {
        alert('User added successfully!');
        this.newUser = { name: '', email: '', password: '' };
        this.showAddUserModal = false;
        this.loadUsers();
      },
      error: (err) => alert('Error adding user: ' + (err.error?.message || 'Please try again'))
    });
  }

  addProvider() {
    const providerData = {
      ...this.newProvider,
      uid: 'provider-' + Date.now(),
      type: 'provider',
      createdAt: new Date()
    };

    this.apiService.signup(providerData).subscribe({
      next: (res) => {
        alert('Provider added successfully!');
        this.newProvider = { name: '', email: '', password: '', address: '', services: [], idProofType: 'aadhar', status: 'pending' };
        this.showAddProviderModal = false;
        this.loadProviders();
      },
      error: (err) => alert('Error adding provider: ' + (err.error?.message || 'Please try again'))
    });
  }

  editUser(user: any) {
    this.editingUser = { ...user };
  }

  saveUser() {
    // Update user logic
    const index = this.users.findIndex(u => u.id === this.editingUser.id);
    if (index !== -1) {
      this.users[index] = { ...this.editingUser };
      alert('User updated successfully!');
      this.editingUser = null;
    }
  }

  editProvider(provider: any) {
    this.editingProvider = { ...provider };
  }

  saveProvider() {
    // Update provider logic
    const index = this.providers.findIndex(p => p.id === this.editingProvider.id);
    if (index !== -1) {
      this.providers[index] = { ...this.editingProvider };
      alert('Provider updated successfully!');
      this.editingProvider = null;
    }
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}