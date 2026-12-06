import { Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  products: Product[] = [
    { id: 1, name: 'Computer', price: 2300, selected: true },
    { id: 2, name: 'Printer', price: 1200, selected: true },
    { id: 3, name: 'Smart Phone', price: 2500, selected: true }
  ];

  getAllProducts(): Product[] {
    return this.products;
  }

  deleteProduct(product: Product): void {
    this.products = this.products.filter((p: Product) => p.id !== product.id);
  }
}
