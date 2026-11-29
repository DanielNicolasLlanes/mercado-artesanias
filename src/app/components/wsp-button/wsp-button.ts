import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-wsp-button',
  imports: [],
  templateUrl: './wsp-button.html',
  styleUrl: './wsp-button.css',
})
export class WspButton {
  @Input() product?: Product;
  @Input() selectedVariant?: ProductVariant;
  @Input() message?: string;

  get whatsappUrl(): string {
    if (this.message) return `https://wa.me/5493513131172?text=${encodeURIComponent(this.message)}`;
    const variantText = this.selectedVariant
      ? ` Variante seleccionada: ${this.selectedVariant.name}.`
      : '';
    const message = `Hola, quisiera consultar por la figura de yeso ${this.product?.name ?? 'este producto'}.${variantText}`;

    return `https://wa.me/5493513131172?text=${encodeURIComponent(message)}`;
  }
}
