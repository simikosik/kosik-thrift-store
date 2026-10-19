import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

interface Product {
  id: number;
  title: string;
}

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly products: Product[] = Array.from({ length: 8 }, (_, index) => ({
    id: index + 1,
    title: `Product ${index + 1}`,
  }));
}
