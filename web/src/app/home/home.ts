import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AuthService, User } from '../services/auth.service';
import { ThemeService } from '../services/theme.service';

interface Category {
  key: string;
  name: string;
  icon: string; // Material icon name
}
interface ServiceItem {
  id: string;
  title: string;
  category: string;
  priceFrom: number;
  rating: number;
  reviews: number;
  location: string;
  eta: string;
  image: string; // assets path
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home implements OnInit {
  currentUser: User | null = null;
  isLoggedIn = false;
  // search model
  q = '';
  loc = '';

  // Hero slider images (service-related)
  sliderImages = [
    'https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aGFpcmRyZXNzZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60',
    'https://images.unsplash.com/photo-1635373676765-6a72dd1bf941?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHBsdW1iZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60',
    'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGVsZWN0cmljaWFufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60',
    'https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dHV0b3J8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60',
    'https://images.unsplash.com/photo-1559028012-481c04fa702d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y2xlYW5pbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60',
    'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8cGFpbnRlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
    'https://images.unsplash.com/photo-1638203096882-4bf1ef3fb5b3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGFjJTIwcmVwYWlyfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60',
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aGFyZHdhcmUlMjBzdG9yZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
    'https://images.unsplash.com/photo-1609081219090-a6d81d3085bf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2FyJTIwbWVjaGFuaWN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60',
    'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGdhcmRuZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60'
  ];
  currentSlideIndex = 0;

  // mock categories with Material Icons
  categories: Category[] = [
    { key: 'salon',       name: 'Salon',       icon: 'content_cut' },
    { key: 'plumber',     name: 'Plumber',     icon: 'plumbing' },
    { key: 'electrician', name: 'Electrician', icon: 'electrical_services' },
    { key: 'hardware',    name: 'Hardware',    icon: 'hardware' },
    { key: 'tutor',       name: 'Tutor',       icon: 'school' },
    { key: 'cleaning',    name: 'Cleaning',    icon: 'cleaning_services' },
    { key: 'ac',          name: 'AC Repair',   icon: 'ac_unit' },
    { key: 'painter',     name: 'Painter',     icon: 'format_paint' },
    { key: 'mechanic',    name: 'Mechanic',    icon: 'handyman' },
    { key: 'gardener',    name: 'Gardener',    icon: 'nature' }
  ];

  // featured services/providers mock
  featured: ServiceItem[] = [
    {
      id: 's1',
      title: 'Basic Haircut (Men)',
      category: 'Salon',
      priceFrom: 149,
      rating: 4.6,
      reviews: 230,
      location: 'Patna',
      eta: '30–45 min',
      image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aGFpcmRyZXNzZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60'
    },
    {
      id: 's2',
      title: 'Pipe Leakage Fix',
      category: 'Plumber',
      priceFrom: 199,
      rating: 4.7,
      reviews: 120,
      location: 'Ranchi',
      eta: '60–90 min',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60'
    },
    {
      id: 's3',
      title: 'Ceiling Fan Install',
      category: 'Electrician',
      priceFrom: 149,
      rating: 4.5,
      reviews: 340,
      location: 'Varanasi',
      eta: '45–60 min',
      image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGVsZWN0cmljaWFufGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60'
    },
    {
      id: 's4',
      title: 'Home Deep Cleaning',
      category: 'Cleaning',
      priceFrom: 999,
      rating: 4.8,
      reviews: 89,
      location: 'Gaya',
      eta: 'Same Day',
      image: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y2xlYW5pbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60'
    }
  ];

  constructor(private authService: AuthService, private themeService: ThemeService) {
    // Start the image slider
    setInterval(() => {
      this.nextSlide();
    }, 2000);
  }

  ngOnInit() {
    // Subscribe to current user
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      this.isLoggedIn = !!user;
    });
    
    // Initialize theme
    this.themeService.setTheme(false); // Default to light theme
  }

  logout() {
    this.authService.logout();
  }

  // search click
  search() {
    // real app: navigate to /services with query params
    // this.router.navigate(['/services'], { queryParams: { q: this.q, loc: this.loc } });
    console.log('Search:', this.q, 'Location:', this.loc);
  }

  // detect current location
  detectLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // Mock location detection - in real app, use reverse geocoding
          const locations = ['Patna', 'Ranchi', 'Varanasi', 'Gaya', 'Muzaffarpur'];
          this.loc = locations[Math.floor(Math.random() * locations.length)];
          console.log('Location detected:', this.loc);
        },
        (error) => {
          console.error('Location detection failed:', error);
          alert('Location detection failed. Please enter manually.');
        }
      );
    } else {
      alert('Geolocation is not supported by this browser.');
    }
  }

  // Next slide for the image slider
  nextSlide() {
    this.currentSlideIndex = (this.currentSlideIndex + 1) % this.sliderImages.length;
  }

  // Go to specific slide
  goToSlide(index: number) {
    this.currentSlideIndex = index;
  }
}