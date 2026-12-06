import { Component } from '@angular/core';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
  standalone: true
})
export class ProductsComponent {
  products: any[] = [
    { id: 1, name: 'Computer', price: 2300, selected: true },
    { id: 2, name: 'Printer', price: 1200, selected: true },
    { id: 3, name: 'Smart Phone', price: 2500, selected: true }
  ];

  handleDelete(product: any) {
    const confirmed = confirm('Are you sure you want to delete this product?');

    if (confirmed) {
      this.products = this.products.filter((p: any) => p.id !== product.id);
    }
  }
}
