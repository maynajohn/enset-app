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
    { name: 'Computer', price: 2300, selected: true },
    { name: 'Printer', price: 1200, selected: true },
    { name: 'Smart Phone', price: 2500, selected: true }
  ];
}
