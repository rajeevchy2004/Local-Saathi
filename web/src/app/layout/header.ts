import { Component, HostListener, ElementRef, AfterViewInit, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService, User } from '../services/auth.service';
import { ThemeService } from '../services/theme.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class Header implements AfterViewInit, OnInit {
  isLoggedIn: boolean = false;
  currentUser: User | null = null;
  private headerElement: HTMLElement | null = null;

  isDarkTheme = false;
  showUserMenu = false;

  constructor(private authService: AuthService, private themeService: ThemeService) {}

  ngOnInit() {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      this.isLoggedIn = !!user;
    });

    this.themeService.isDarkTheme$.subscribe(isDark => {
      this.isDarkTheme = isDark;
    });
  }

  ngAfterViewInit() {
    this.headerElement = document.querySelector('.header');
  }

  logout() {
    this.authService.logout();
  }

  toggleTheme() {
    this.themeService.toggleTheme();
  }

  toggleUserMenu() {
    this.showUserMenu = !this.showUserMenu;
  }

  closeUserMenu() {
    this.showUserMenu = false;
  }

  @HostListener('window:scroll')
  onWindowScroll() {
    if (!this.headerElement) return;
    
    if (window.pageYOffset > 50) {
      this.headerElement.classList.add('scrolled');
    } else {
      this.headerElement.classList.remove('scrolled');
    }
  }
}