import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject, Input, OnChanges, signal, SimpleChanges } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { WspButton } from '../wsp-button/wsp-button';

@Component({
  selector: 'app-card',
  imports: [CommonModule, WspButton],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card implements OnChanges {
  @Input( {required: true} ) product! : Product;
  selectedVariant = 0;
  selectedSize = '';
  private readonly cart = inject(CartService);
  private readonly destroyRef = inject(DestroyRef);
  readonly addedToCart = signal(false);
  private feedbackTimeout?: ReturnType<typeof setTimeout>;

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.feedbackTimeout) clearTimeout(this.feedbackTimeout);
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['product']) {
      this.selectedSize = this.product.sizes?.[0] ?? '';
    }
  }

  addToCart(): void {
    if (this.addedToCart()) return;

    this.cart.add(this.product, this.product.variants[this.selectedVariant], this.selectedSize || undefined);
    this.addedToCart.set(true);
    this.feedbackTimeout = setTimeout(() => {
      this.addedToCart.set(false);
      this.feedbackTimeout = undefined;
    }, 1400);
  }
}
