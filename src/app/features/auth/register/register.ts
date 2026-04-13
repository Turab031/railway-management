import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.component.html'
})
export class RegisterComponent {
  fullName = '';
  email = '';
  password = '';
  role: 'User' | 'Admin' = 'User';
  loading = false;
  error = '';

  auth = inject(AuthService);
  router = inject(Router);

  submit(): void {
    this.loading = true;
    this.error = '';
    this.auth.register({ fullName: this.fullName, email: this.email, password: this.password, role: this.role }).subscribe({
      next: (res) => {
        this.router.navigate([res.user.role === 'Admin' ? '/admin' : '/dashboard']);
      },
      error: (e) => {
        this.error = e.error?.message || 'Registration failed';
        this.loading = false;
      }
    });
  }
}