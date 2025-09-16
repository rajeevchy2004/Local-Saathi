import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient) {}

  // Auth endpoints
  signup(userData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/signup`, userData);
  }

  login(loginData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/login`, loginData);
  }

  createAdmin(adminData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/create-admin`, adminData);
  }

  // Categories endpoints
  getCategories(): Observable<any> {
    return this.http.get(`${this.baseUrl}/categories`);
  }

  createCategory(categoryData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/categories`, categoryData);
  }

  updateCategory(id: string, categoryData: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/categories/${id}`, categoryData);
  }

  deleteCategory(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/categories/${id}`);
  }

  // Services endpoints
  getServices(): Observable<any> {
    return this.http.get(`${this.baseUrl}/services`);
  }

  getServicesByCategory(categoryId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/services/category/${categoryId}`);
  }

  createService(serviceData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/services`, serviceData);
  }

  updateService(id: string, serviceData: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/services/${id}`, serviceData);
  }

  deleteService(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/services/${id}`);
  }

  // Bookings endpoints
  createBooking(bookingData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/bookings`, bookingData);
  }

  getUserBookings(userId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/bookings/user/${userId}`);
  }

  getProviderBookings(providerId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/bookings/provider/${providerId}`);
  }

  updateBookingStatus(id: string, status: string): Observable<any> {
    return this.http.put(`${this.baseUrl}/bookings/${id}/status`, { status });
  }

  // Provider services endpoints
  getProviderServices(providerId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/services/provider/${providerId}`);
  }

  addProviderService(serviceData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/services/provider`, serviceData);
  }

  updateProviderService(id: string, serviceData: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/services/provider/${id}`, serviceData);
  }

  deleteProviderService(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/services/provider/${id}`);
  }
}