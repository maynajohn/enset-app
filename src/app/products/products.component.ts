import { Component, OnInit } from '@angular/core';
import { Product } from '../models/product';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
  standalone: true
})
export class ProductsComponent implements OnInit {
  products!: Product[];

  constructor(private productService: ProductService) {
  }

  ngOnInit(): void {
    this.getAllProducts();
  }

  getAllProducts(): void {
    this.productService.getAllProducts().subscribe({
      next: (data: Product[]) => this.products = data,
      error: (err: unknown) => console.log(err)
    });
  }

  handleDelete(product: Product): void {
    const confirmed = confirm('Are you sure you want to delete this product?');

    if (confirmed) {
      this.productService.deleteProduct(product).subscribe({
        next: () => this.getAllProducts(),
        error: (err: unknown) => console.log(err)
      });
    }
  }
}
