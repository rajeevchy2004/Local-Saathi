import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';
import { AuthService, User } from '../services/auth.service';
import { Auth, signInWithEmailAndPassword } from '@angular/fire/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  loginType: 'user' | 'provider' | 'admin' = 'user';
  showDropdown = false;
  isLoading = false;
  errorMessage = '';
  
  // User login form
  userForm = {
    email: '',
    password: ''
  };
  
  // Provider login form
  providerForm = {
    email: '',
    password: '',
    idProof: ''
  };
  
  // Admin login form
  adminForm = {
    email: '',
    password: ''
  };
  
  idProofTypes = [
    { value: 'aadhar', label: 'Aadhar Card' },
    { value: 'pan', label: 'PAN Card' },
    { value: 'voter', label: 'Voter ID Card' }
  ];
  
  private auth = inject(Auth);

  constructor(private router: Router, private apiService: ApiService, private authService: AuthService) {}
  
  toggleDropdown() {
    this.showDropdown = !this.showDropdown;
  }
  
  selectLoginType(type: 'user' | 'provider' | 'admin') {
    this.loginType = type;
    this.showDropdown = false;
    this.errorMessage = '';
  }
  
  async onSubmit() {
    this.isLoading = true;
    this.errorMessage = '';

    try {
      let email = '';
      let password = '';

      if (this.loginType === 'user') {
        email = this.userForm.email;
        password = this.userForm.password;
      } else if (this.loginType === 'provider') {
        email = this.providerForm.email;
        password = this.providerForm.password;
        
        if (!this.providerForm.idProof) {
          this.errorMessage = 'Please select your ID proof type';
          this.isLoading = false;
          return;
        }
      } else {
        // Admin login - skip Firebase, direct login
        email = this.adminForm.email;
        password = this.adminForm.password;
        
        this.isLoading = false;
        const adminData: User = {
          uid: 'admin-' + Date.now(),
          name: 'Admin User',
          email: this.adminForm.email,
          type: 'admin' as 'admin'
        };
        this.authService.setCurrentUser(adminData);
        alert('Admin login successful!');
        this.router.navigate(['/admin']);
        return;
      }

      // Firebase authentication for user/provider
      const userCredential = await signInWithEmailAndPassword(this.auth, email, password);
      
      // Verify user data in backend
      const loginData = {
        uid: userCredential.user.uid,
        email: userCredential.user.email,
        type: this.loginType
      };

      this.apiService.login(loginData)
        .subscribe({
          next: (res: any) => {
            this.isLoading = false;
            
            // Set user data in auth service
            const userData = {
              ...res.user,
              type: this.loginType
            };
            this.authService.setCurrentUser(userData);
            
            alert(`${this.loginType.charAt(0).toUpperCase() + this.loginType.slice(1)} login successful!`);
            this.router.navigate(['/']);
          },
          error: (err) => {
            this.isLoading = false;
            this.errorMessage = err.error?.message || 'Login failed. Please try again.';
          }
        });

    } catch (error: any) {
      console.error('Login error:', error);
      this.errorMessage = this.getFirebaseErrorMessage(error.code);
      this.isLoading = false;
    }
  }

  getFirebaseErrorMessage(errorCode: string): string {
    switch (errorCode) {
      case 'auth/user-not-found':
        return 'No account found with this email address.';
      case 'auth/wrong-password':
        return 'Incorrect password. Please try again.';
      case 'auth/invalid-email':
        return 'The email address is not valid.';
      case 'auth/user-disabled':
        return 'This account has been disabled.';
      case 'auth/too-many-requests':
        return 'Too many failed login attempts. Please try again later.';
      default:
        return 'Login failed. Please check your credentials and try again.';
    }
  }
}