import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import servicesData from '../data/services.json';

@Component({
  selector: 'app-provider-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './provider-details.html',
  styleUrls: ['./provider-details.css']
})
export class ProviderDetails implements OnInit {
  providerId: string = '';
  provider: any = null;
  providerServices: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.providerId = params['providerId'];
      this.loadProviderDetails();
    });
  }

  loadProviderDetails() {
    // Find provider across all services
    let foundProvider: any = null;
    const services: any[] = [];

    servicesData.categories.forEach(category => {
      category.services.forEach(service => {
        const provider = service.providers.find((p: any) => p.id === this.providerId);
        if (provider && !foundProvider) {
          foundProvider = {
            ...provider,
            email: this.generateEmail(provider.name),
            address: this.generateAddress(provider.location)
          };
        }
        if (provider) {
          services.push({
            name: service.name,
            description: service.description,
            categoryName: category.name,
            categoryIcon: category.icon,
            price: provider.price
          });
        }
      });
    });

    this.provider = foundProvider;
    this.providerServices = services;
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

  goBack() {
    this.router.navigate(['/all-providers']);
  }

  onBookService(service: any) {
    alert(`Booking ${service.name} with ${this.provider.name}`);
  }

  onContactProvider() {
    alert(`Contact ${this.provider.name} at ${this.provider.email}`);
  }
}