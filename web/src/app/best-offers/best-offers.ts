import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import servicesData from '../data/services.json';

@Component({
  selector: 'app-best-offers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './best-offers.html',
  styleUrls: ['./best-offers.css']
})
export class BestOffers implements OnInit {
  bestServices: any[] = [];
  filteredServices: any[] = [];
  topProviders: any[] = [];
  filteredProviders: any[] = [];
  specialOffers: any[] = [];
  searchQuery: string = '';

  constructor(private router: Router) {}

  ngOnInit() {
    this.loadBestOffers();
  }

  loadBestOffers() {
    // Get all services with providers
    const allServices: any[] = [];
    servicesData.categories.forEach(category => {
      category.services.forEach(service => {
        allServices.push({
          ...service,
          categoryId: category.id,
          categoryName: category.name,
          categoryIcon: category.icon
        });
      });
    });

    // Best services based on provider count and ratings
    this.bestServices = allServices
      .filter(service => service.providers.length > 0)
      .sort((a, b) => {
        const avgRatingA = this.getAverageRating(a.providers);
        const avgRatingB = this.getAverageRating(b.providers);
        return (avgRatingB * b.providers.length) - (avgRatingA * a.providers.length);
      })
      .slice(0, 8);

    // Top providers across all services
    const allProviders: any[] = [];
    allServices.forEach(service => {
      service.providers.forEach((provider: any) => {
        allProviders.push({
          ...provider,
          serviceName: service.name,
          categoryName: service.categoryName,
          categoryIcon: service.categoryIcon,
          serviceId: service.id,
          categoryId: service.categoryId
        });
      });
    });

    this.topProviders = allProviders
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 6);
    
    this.filteredServices = [...this.bestServices];
    this.filteredProviders = [...this.topProviders];

    // Special offers (mock data)
    this.specialOffers = [
      {
        title: "First Booking Discount",
        description: "Get 20% off on your first service booking",
        discount: "20% OFF",
        validTill: "31st Dec 2024",
        icon: "local_offer",
        color: "#FF6B6B"
      },
      {
        title: "Weekend Special",
        description: "Book any home cleaning service on weekends",
        discount: "₹100 OFF",
        validTill: "Every Weekend",
        icon: "weekend",
        color: "#4ECDC4"
      },
      {
        title: "Bulk Booking",
        description: "Book 3+ services and save more",
        discount: "15% OFF",
        validTill: "Limited Time",
        icon: "shopping_cart",
        color: "#45B7D1"
      }
    ];
  }

  getAverageRating(providers: any[]): number {
    if (providers.length === 0) return 0;
    const sum = providers.reduce((acc, provider) => acc + provider.rating, 0);
    return Math.round((sum / providers.length) * 10) / 10;
  }

  onServiceClick(service: any) {
    this.router.navigate(['/providers', service.categoryId, service.id]);
  }

  onProviderClick(provider: any) {
    this.router.navigate(['/providers', provider.categoryId, provider.serviceId]);
  }

  onSearch() {
    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase();
      
      this.filteredServices = this.bestServices.filter(service => 
        service.name.toLowerCase().includes(query) ||
        service.categoryName.toLowerCase().includes(query) ||
        service.description.toLowerCase().includes(query)
      );
      
      this.filteredProviders = this.topProviders.filter(provider => 
        provider.name.toLowerCase().includes(query) ||
        provider.serviceName.toLowerCase().includes(query) ||
        provider.categoryName.toLowerCase().includes(query)
      );
    } else {
      this.filteredServices = [...this.bestServices];
      this.filteredProviders = [...this.topProviders];
    }
  }
}