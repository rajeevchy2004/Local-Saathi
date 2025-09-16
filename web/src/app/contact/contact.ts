import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class Contact {
  contactForm = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    userType: 'customer'
  };

  isSubmitting = false;

  onSubmit() {
    if (this.isFormValid()) {
      this.isSubmitting = true;
      
      // Simulate form submission
      setTimeout(() => {
        alert('Thank you for contacting us! We will get back to you within 24 hours.');
        this.resetForm();
        this.isSubmitting = false;
      }, 2000);
    }
  }

  isFormValid(): boolean {
    return !!(this.contactForm.name && 
             this.contactForm.email && 
             this.contactForm.subject && 
             this.contactForm.message);
  }

  resetForm() {
    this.contactForm = {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      userType: 'customer'
    };
  }
}