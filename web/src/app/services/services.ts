import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import servicesData from '../data/services.json';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.html',
  styleUrls: ['./services.css']
})
export class Services implements OnInit {
  categoryId: string = '';
  category: any = null;
  services: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.categoryId = params['categoryId'];
      this.loadServices();
    });
  }

  loadServices() {
    this.category = servicesData.categories.find(cat => cat.id === this.categoryId);
    if (this.category) {
      this.services = this.category.services;
    }
  }

  onServiceClick(serviceId: string) {
    this.router.navigate(['/providers', this.categoryId, serviceId]);
  }

  goBack() {
    this.router.navigate(['/categories']);
  }
}