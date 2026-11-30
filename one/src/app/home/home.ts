
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../services/product';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private readonly productService = inject(ProductService);
  private readonly authService = inject(AuthService);
  protected readonly products = this.productService.products;
  protected readonly authReady = this.authService.authReady;
  protected readonly user = this.authService.user;
  protected readonly authMode = signal<'login' | 'register' | null>(null);
  protected readonly authBusy = signal(false);
  protected readonly authError = signal<string | null>(null);
  protected readonly searchQuery = signal('');
  protected readonly filteredProducts = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();

    if (!query) {
      return this.products();
    }

    return this.products().filter(product =>
      product.title.toLowerCase().includes(query) ||
      product.seller.username.toLowerCase().includes(query)
    );
  });

  protected onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input.value);
  }

  protected openAuth(mode: 'login' | 'register'): void {
    this.authError.set(null);
    this.authMode.set(mode);
  }

  protected async submitAuth(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    const form = event.currentTarget;

    if (!(form instanceof HTMLFormElement)) {
      return;
    }

    const formData = new FormData(form);
    const email = formData.get('email');
    const password = formData.get('password');

    if (typeof email !== 'string' || typeof password !== 'string') {
      this.authError.set('Enter an email address and password.');
      return;
    }

    this.authBusy.set(true);
    this.authError.set(null);

    try {
      if (this.authMode() === 'register') {
        await this.authService.register(email, password);
      } else {
        await this.authService.login(email, password);
      }

      this.authMode.set(null);
      form.reset();
    } catch (error) {
      console.error('Firebase authentication failed:', error);
      this.authError.set(
        error instanceof Error ? error.message : 'Authentication failed. Please try again.',
      );
    } finally {
      this.authBusy.set(false);
    }
  }

  protected async signOut(): Promise<void> {
    this.authError.set(null);

    try {
      await this.authService.logout();
    } catch (error) {
      console.error('Firebase sign-out failed:', error);
      this.authError.set(
        error instanceof Error ? error.message : 'Unable to sign out. Please try again.',
      );
    }
  }
}
