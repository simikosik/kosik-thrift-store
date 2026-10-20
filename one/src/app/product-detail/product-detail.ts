
import { Component, computed, inject } from '@angular/core';
import { Location } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  condition: string;
  seller: string;
}

@Component({
  selector: 'app-product-detail',
  imports: [RouterLink],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly location = inject(Location);

  protected readonly productId = computed(() =>
    Number(this.route.snapshot.paramMap.get('id'))
  );

  protected readonly products: Product[] = [
    {
      id: 1,
      title: 'Product 1',
      price: 25,
      description: 'A second-hand item in good condition.',
      condition: 'Good',
      seller: 'Seller1',
    },
    {
      id: 2,
      title: 'Product 2',
      price: 40,
      description: 'A pre-owned item ready for a new owner.',
      condition: 'Very good',
      seller: 'Seller2',
    },
    {
      id: 3,
      title: 'Product 3',
      price: 15,
      description: 'A used item with some signs of wear.',
      condition: 'Used',
      seller: 'Seller3',
    },
    {
      id: 4,
      title: 'Product 4',
      price: 55,
      description: 'A second-hand item in very good condition.',
      condition: 'Very good',
      seller: 'Seller4',
    },
    {
      id: 5,
      title: 'Product 5',
      price: 30,
      description: 'A pre-owned item in good condition.',
      condition: 'Good',
      seller: 'Seller5',
    },
    {
      id: 6,
      title: 'Product 6',
      price: 20,
      description: 'A used item looking for a new owner.',
      condition: 'Used',
      seller: 'Seller6',
    },
    {
      id: 7,
      title: 'Product 7',
      price: 65,
      description: 'A second-hand item in very good condition.',
      condition: 'Very good',
      seller: 'Seller7',
    },
    {
      id: 8,
      title: 'Product 8',
      price: 35,
      description: 'A pre-owned item in good condition.',
      condition: 'Good',
      seller: 'Seller8',
    },
  ];

  protected readonly product = computed(() =>
    this.products.find(item => item.id === this.productId())
  );

  protected goBack(): void {
    this.location.back();
  }
}
