
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth';


@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly email = signal('');
  protected readonly password = signal('');

  protected readonly errorMessage = signal('');
  protected readonly loading = signal(false);

  protected async login(): Promise<void> {
    this.errorMessage.set('');
    this.loading.set(true);

    try {
      await this.authService.login(
        this.email(),
        this.password()
      );

      await this.router.navigate(['/']);
    } catch (error: unknown) {
      this.errorMessage.set(this.getErrorMessage(error));
    } finally {
      this.loading.set(false);
    }
  }

  private getErrorMessage(error: unknown): string {
    if (typeof error !== 'object' || error === null || !('code' in error)) {
      return 'Something went wrong. Please try again.';
    }

    switch (error.code) {
      case 'auth/invalid-credential':
        return 'Incorrect email or password.';

      case 'auth/invalid-email':
        return 'Please enter a valid email address.';

      case 'auth/user-disabled':
        return 'This account has been disabled.';

      case 'auth/too-many-requests':
        return 'Too many attempts. Please try again later.';

      case 'auth/network-request-failed':
        return 'Network error. Please check your connection.';

      default:
        return 'Login failed. Please try again.';
    }
  }
}
