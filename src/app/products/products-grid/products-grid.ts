import { Component, signal, computed, inject, model } from '@angular/core';
import { ProductsCard } from '../products-card/products-card';
import { Product } from '../product';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../cart/cart-service';

@Component({
  selector: 'app-products-grid',
  imports: [ProductsCard, MatIconModule, MatInputModule, MatFormFieldModule, FormsModule],
  templateUrl: './products-grid.html',
  styleUrl: './products-grid.scss',
})
export class ProductsGrid {
  private readonly cartService = inject(CartService);
  protected readonly searchTerm = model('');
  protected readonly products = signal<Product[]>([
    {
      id: 1,
      name: 'Premium Wireless Headphones',
      description:
        'High-quality wireless headphones with noise cancellation and premium sound quality.',
      price: 199.99,
      originalPrice: 249.99,
    },
    {
      id: 2,
      name: 'Smart Fitness Watch',
      description:
        'Track your fitness goals with this advanced smartwatch featuring heart rate monitoring.',
      price: 299.99,
    },
    {
      id: 3,
      name: 'Portable Bluetooth Speaker',
      description: 'Compact speaker with powerful bass and 12-hour battery life.',
      price: 79.99,
      originalPrice: 99.99,
    },
    {
      id: 4,
      name: 'Wireless Noise-Cancelling Earbuds',
      description:
        'True wireless earbuds with active noise cancellation and up to 30 hours of total battery life.',
      price: 129.99,
    },
    {
      id: 5,
      name: 'Smart Home Voice Assistant Speaker',
      description:
        'Compact smart speaker with built-in voice assistant, premium sound, and seamless smart home integration.',
      price: 49.99,
      originalPrice: 79.99,
    },
    {
      id: 6,
      name: '4K Ultra HD Webcam',
      description:
        'Professional streaming webcam with 4K resolution, autofocus, dual microphones, and wide-angle lens.',
      price: 89.99,
    },
  ]);
  protected readonly filteredProducts = computed(() => {
    const term = this.searchTerm().toLocaleLowerCase().trim();
    if (!term) {
      return this.products();
    }
    return this.products().filter(
      (product) =>
        product.name.toLocaleLowerCase().includes(term) ||
        product.description.toLocaleLowerCase().includes(term)
    );
  });

  protected onAddToCart(product: Product): void {
    this.cartService.addToCart(product);
    console.log(`Product added to cart: ${product.name}`);
  }
  protected cleanSearch() {
    this.searchTerm.set('');
  }
  protected trimSearch() {
    this.searchTerm.update((value) => value.trim());
  }
}
