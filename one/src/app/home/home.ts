
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Product {
  id: number;
  title: string;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected readonly products: Product[] = Array.from(
    { length: 8 },
    (_, index) => ({
      id: index + 1,
      title: `Product ${index + 1}`,
    })
  );
}
