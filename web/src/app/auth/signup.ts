import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Auth, createUserWithEmailAndPassword, updateProfile } from '@angular/fire/auth';

interface UserForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  type?: 'user' | 'provider';
}

interface ProviderForm extends UserForm {
  address: string;
  services: string[];
  idProofType: string;
  idProofFile: File | null;
}

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css']
})
export class Signup {
  signupType: 'user' | 'provider' = 'user';
  showDropdown = false;
  isLoading = false; // Added the missing isLoading property
  errorMessage = '';

  userForm: UserForm = { name: '', email: '', password: '', confirmPassword: '' };
  providerForm: ProviderForm = {
    name: '', email: '', password: '', confirmPassword: '',
    address: '', services: [], idProofType: '', idProofFile: null
  };

  availableServices: any[] = [
    { id: 'plumbing', name: 'Plumbing', category: 'Home Services' },
    { id: 'electrical', name: 'Electrical', category: 'Home Services' },
    { id: 'cleaning', name: 'Cleaning', category: 'Home Services' },
    { id: 'painting', name: 'Painting', category: 'Home Services' },
    { id: 'carpentry', name: 'Carpentry', category: 'Home Services' },
    { id: 'tutoring', name: 'Tutoring', category: 'Education' },
    { id: 'beauty', name: 'Beauty Services', category: 'Personal Care' },
    { id: 'fitness', name: 'Fitness Training', category: 'Health & Wellness' }
  ];

  idProofTypes = [
    { value: 'aadhar', label: 'Aadhar Card' },
    { value: 'pan', label: 'PAN Card' },
    { value: 'voter', label: 'Voter ID Card' }
  ];

  private auth = inject(Auth);

  constructor(private http: HttpClient, private router: Router) {}

  toggleDropdown() { 
    this.showDropdown = !this.showDropdown; 
  }

  selectSignupType(type: 'user' | 'provider') { 
    this.signupType = type; 
    this.showDropdown = false; 
    this.errorMessage = '';
  }

  onServiceChange(serviceId: string, event: any) {
    if (event.target.checked) {
      this.providerForm.services.push(serviceId);
    } else {
      this.providerForm.services = this.providerForm.services.filter(id => id !== serviceId);
    }
  }

  onFileSelect(event: any) { 
    this.providerForm.idProofFile = event.target.files[0] ?? null; 
  }

  async onSubmit() {
    this.isLoading = true;
    this.errorMessage = '';

    try {
      // Validate form
      if (!this.validateForm()) {
        this.isLoading = false;
        return;
      }

      // Firebase signup
      if (this.signupType === 'user') {
        const userCredential = await createUserWithEmailAndPassword(
          this.auth, 
          this.userForm.email, 
          this.userForm.password
        );
        
        await updateProfile(userCredential.user, { 
          displayName: this.userForm.name 
        });

        // Save user data to backend
        const userData = {
          uid: userCredential.user.uid,
          name: this.userForm.name,
          email: this.userForm.email,
          type: 'user'
        };

        await this.saveUserData(userData);

      } else {
        const userCredential = await createUserWithEmailAndPassword(
          this.auth, 
          this.providerForm.email, 
          this.providerForm.password
        );
        
        await updateProfile(userCredential.user, { 
          displayName: this.providerForm.name 
        });

        // Save provider data to backend
        const providerData = {
          uid: userCredential.user.uid,
          name: this.providerForm.name,
          email: this.providerForm.email,
          type: 'provider',
          address: this.providerForm.address,
          services: this.providerForm.services,
          idProofType: this.providerForm.idProofType,
          idProofFile: this.providerForm.idProofFile ? this.providerForm.idProofFile.name : null
        };

        await this.saveUserData(providerData);
      }

    } catch (error: any) {
      console.error('Signup error:', error);
      this.isLoading = false;
      
      // Check if it's a Firebase error or backend error
      if (error.code) {
        this.errorMessage = this.getFirebaseErrorMessage(error.code);
      } else {
        this.errorMessage = error.message || 'An error occurred during signup. Please try again.';
      }
    }
  }

  validateForm(): boolean {
    if (this.signupType === 'user') {
      if (this.userForm.password !== this.userForm.confirmPassword) {
        this.errorMessage = 'Passwords do not match!';
        return false;
      }
      if (this.userForm.password.length < 6) {
        this.errorMessage = 'Password should be at least 6 characters long!';
        return false;
      }
    } else {
      if (this.providerForm.password !== this.providerForm.confirmPassword) {
        this.errorMessage = 'Passwords do not match!';
        return false;
      }
      if (this.providerForm.password.length < 6) {
        this.errorMessage = 'Password should be at least 6 characters long!';
        return false;
      }
      if (this.providerForm.services.length === 0) {
        this.errorMessage = 'Please select at least one service!';
        return false;
      }
      if (!this.providerForm.idProofType) {
        this.errorMessage = 'Please select an ID proof type!';
        return false;
      }
      if (!this.providerForm.idProofFile) {
        this.errorMessage = 'Please upload your ID proof document!';
        return false;
      }
    }
    return true;
  }

  getFirebaseErrorMessage(errorCode: string): string {
    switch (errorCode) {
      case 'auth/email-already-in-use':
        return 'This email is already registered. Please use a different email or login.';
      case 'auth/invalid-email':
        return 'The email address is not valid.';
      case 'auth/operation-not-allowed':
        return 'Email/password accounts are not enabled.';
      case 'auth/weak-password':
        return 'The password is too weak. Please choose a stronger password.';
      default:
        return 'An error occurred during signup. Please try again.';
    }
  }

  async saveUserData(userData: any): Promise<void> {
    return new Promise((resolve, reject) => {
      console.log('Sending data to backend:', userData);
      
      this.http.post('http://localhost:5000/api/auth/signup', userData).subscribe({
        next: (response: any) => {
          console.log('Backend response:', response);
          this.isLoading = false;
          alert(`${userData.type === 'provider' ? 'Provider' : 'User'} account created successfully!`);
          this.router.navigate(['/login']);
          resolve();
        },
        error: (err: any) => {
          console.error('Backend error:', err);
          this.isLoading = false;
          this.errorMessage = 'Backend Error: ' + (err.error?.message || err.message || 'Failed to save user data');
          reject(err);
        }
      });
    });
  }
}