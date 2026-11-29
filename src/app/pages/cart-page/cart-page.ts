import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { WspButton } from '../../components/wsp-button/wsp-button';

@Component({
  selector: 'app-cart-page',
  imports: [RouterLink, WspButton],
  templateUrl: './cart-page.html',
  styleUrl: './cart-page.css',
})
export class CartPage {
  readonly cart = inject(CartService);
  readonly orderMessage = () => {
    const lines = this.cart.lines().map((line) => {
      const variant = line.variant ? ` (${line.variant.name})` : '';
      const size = line.size ? ` (${line.size})` : '';
      return `• ${line.product.name}${variant}${size} — ${line.quantity} × ${this.money(line.unitPrice)} = ${this.money(line.lineTotal)}`;
    });
    return `Hola, quisiera realizar este pedido:\n\n${lines.join('\n')}\n\nSubtotal: ${this.money(this.cart.subtotal())}`;
  };

  money(value: number): string {
    return `$${value.toFixed(2)}`;
  }
}
