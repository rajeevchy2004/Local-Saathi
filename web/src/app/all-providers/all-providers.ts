import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import servicesData from '../data/services.json';

@Component({
  selector: 'app-all-providers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './all-providers.html',
  styleUrls: ['./all-providers.css']
})
export class AllProviders implements OnInit {
  allProviders: any[] = [];
  filteredProviders: any[] = [];
  searchQuery: string = '';

  constructor(private router: Router) {}

  ngOnInit() {
    this.loadAllProviders();
  }

  loadAllProviders() {
    const providers: any[] = [];
    
    servicesData.categories.forEach(category => {
      category.services.forEach(service => {
        service.providers.forEach((provider: any) => {
          // Check if provider already exists
          const existingProvider = providers.find(p => p.name === provider.name);
          
          if (existingProvider) {
            // Add service to existing provider
            existingProvider.services.push({
              name: service.name,
              categoryName: category.name,
              categoryIcon: category.icon,
              price: provider.price
            });
          } else {
            // Create new provider entry
            providers.push({
              ...provider,
              email: this.generateEmail(provider.name),
              address: this.generateAddress(provider.location),
              services: [{
                name: service.name,
                categoryName: category.name,
                categoryIcon: category.icon,
                price: provider.price
              }]
            });
          }
        });
      });
    });

    this.allProviders = providers.slice(0, 25); // Limit to 25 providers
    this.filteredProviders = [...this.allProviders];
  }

  onSearch() {
    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase();
      this.filteredProviders = this.allProviders.filter(provider => 
        provider.name.toLowerCase().includes(query) ||
        provider.services.some((service: any) => service.name.toLowerCase().includes(query))
      );
    } else {
      this.filteredProviders = [...this.allProviders];
    }
  }

  generateEmail(name: string): string {
    const cleanName = name.toLowerCase().replace(/\s+/g, '');
    return `${cleanName}@localsaathi.com`;
  }

  generateAddress(location: string): string {
    const addresses = [
      `123 Main Street, ${location}`,
      `456 Park Avenue, ${location}`,
      `789 Market Road, ${location}`,
      `321 Business Center, ${location}`,
      `654 Commercial Complex, ${location}`
    ];
    return addresses[Math.floor(Math.random() * addresses.length)];
  }

  onProviderClick(provider: any) {
    this.router.navigate(['/provider-details', provider.id]);
  }
}