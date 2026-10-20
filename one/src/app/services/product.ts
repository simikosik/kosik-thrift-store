
import { Injectable } from '@angular/core';
import { Product } from '../interfaces/product-interface';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private readonly products: Product[] = [
    {
      id: 1,
      title: 'Product 1',
      price: 25,
      description: 'A second-hand item in good condition.',
      condition: 'Good',
      seller: { id: 1, username: 'VintageShop' },
    },
    {
      id: 2,
      title: 'Product 2',
      price: 40,
      description: 'A pre-owned item ready for a new owner.',
      condition: 'Very good',
      seller: { id: 2, username: 'ResaleStore' },
    },
    {
      id: 3,
      title: 'Product 3',
      price: 15,
      description: 'A used item with some signs of wear.',
      condition: 'Used',
      seller: { id: 1, username: 'VintageShop' },
    },
    {
      id: 4,
      title: 'Product 4',
      price: 55,
      description: 'A second-hand item in very good condition.',
      condition: 'Very good',
      seller: { id: 3, username: 'ArchiveShop' },
    },
    {
      id: 5,
      title: 'Product 5',
      price: 30,
      description: 'A pre-owned item in good condition.',
      condition: 'Good',
      seller: { id: 2, username: 'ResaleStore' },
    },
    {
      id: 6,
      title: 'Product 6',
      price: 20,
      description: 'A used item looking for a new owner.',
      condition: 'Used',
      seller: { id: 4, username: 'ClosetFinds' },
    },
    {
      id: 7,
      title: 'Product 7',
      price: 65,
      description: 'A second-hand item in very good condition.',
      condition: 'Very good',
      seller: { id: 3, username: 'ArchiveShop' },
    },
    {
      id: 8,
      title: 'Product 8',
      price: 35,
      description: 'A pre-owned item in good condition.',
      condition: 'Good',
      seller: { id: 4, username: 'ClosetFinds' },
    },
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(product => product.id === id);
  }
}
