
import { Component, computed, inject } from '@angular/core';
import { Location } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { ProductService } from '../services/product';

@Component({
  selector: 'app-product-detail',
  imports: [RouterLink],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly location = inject(Location);
  private readonly productService = inject(ProductService);

  private readonly routeParams = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });

  protected readonly product = computed(() => {
    const id = Number(this.routeParams().get('id'));

    if (!Number.isInteger(id) || id <= 0) {
      return undefined;
    }

    return this.productService.getProductById(id);
  });

  protected goBack(): void {
    this.location.back();
  }
}
