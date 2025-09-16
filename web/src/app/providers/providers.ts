import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import servicesData from '../data/services.json';

@Component({
  selector: 'app-providers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './providers.html',
  styleUrls: ['./providers.css']
})
export class Providers implements OnInit {
  categoryId: string = '';
  serviceId: string = '';
  service: any = null;
  providers: any[] = [];
  showBookingModal: boolean = false;
  selectedProvider: any = null;
  userEmail: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.categoryId = params['categoryId'];
      this.serviceId = params['serviceId'];
      this.loadProviders();
    });
  }

  loadProviders() {
    const category = servicesData.categories.find(cat => cat.id === this.categoryId);
    if (category) {
      this.service = category.services.find(svc => svc.id === this.serviceId);
      if (this.service) {
        this.providers = this.service.providers;
      }
    }
  }

  onBookNow(provider: any) {
    this.selectedProvider = provider;
    this.showBookingModal = true;
  }

  onContact(provider: any) {
    alert(`Contact ${provider.name} at their location: ${provider.location}`);
  }

  closeModal() {
    this.showBookingModal = false;
    this.selectedProvider = null;
    this.userEmail = '';
  }

  sendBookingEmail() {
    if (this.userEmail && this.selectedProvider) {
      // Simulate email sending
      alert(`Booking request sent to ${this.selectedProvider.name}! They will contact you at ${this.userEmail}`);
      this.closeModal();
    }
  }

  goBack() {
    this.router.navigate(['/services', this.categoryId]);
  }
}