import { computed, inject, Injectable, signal } from '@angular/core';
import { ProductService } from './product.service';

interface StoredCartLine {
  productId: number;
  variantName?: string;
  size?: string;
  quantity: number;
}

export interface CartLine extends StoredCartLine {
  product: Product;
  variant?: ProductVariant;
  unitPrice: number;
  lineTotal: number;
  imageUrl: string;
}

const STORAGE_KEY = 'mercado-artesanias:cart:v1';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly products = inject(ProductService);
  private readonly storedLines = signal<StoredCartLine[]>(this.restore());
  readonly lines = computed<CartLine[]>(() => this.storedLines().flatMap((line) => {
    const product = this.products.products.find((item) => item.id === line.productId);
    if (!product) return [];
    const variant = line.variantName
      ? product.variants.find((item) => item.name === line.variantName)
      : undefined;
    if (line.variantName && !variant) return [];
    if (product.sizes?.length ? !line.size || !product.sizes.includes(line.size) : line.size !== undefined) return [];
    const unitPrice = product.price ?? 0;
    return [{
      ...line,
      product,
      variant,
      unitPrice,
      lineTotal: unitPrice * line.quantity,
      imageUrl: variant?.imageUrl ?? product.imageUrl,
    }];
  }));
  readonly itemCount = computed(() => this.lines().reduce((total, line) => total + line.quantity, 0));
  readonly subtotal = computed(() => this.lines().reduce((total, line) => total + line.lineTotal, 0));

  constructor() {
    this.persist();
  }

  add(product: Product, variant?: ProductVariant, size?: string): void {
    if (variant && !product.variants.some((item) => item.name === variant.name)) return;
    if (product.sizes?.length ? !size || !product.sizes.includes(size) : size !== undefined) return;
    const current = this.storedLines();
    const existing = current.find((line) => this.matches(line, product.id, variant?.name, size));
    this.updateLines(existing
      ? current.map((line) => line === existing ? { ...line, quantity: line.quantity + 1 } : line)
      : [...current, { productId: product.id, ...(variant ? { variantName: variant.name } : {}), ...(size ? { size } : {}), quantity: 1 }]);
  }

  setQuantity(productId: number, variantName: string | undefined, quantity: number, size?: string): void {
    const safeQuantity = Math.floor(quantity);
    if (!Number.isFinite(quantity)) return;
    if (safeQuantity < 1) {
      this.remove(productId, variantName, size);
      return;
    }
    this.updateLines(this.storedLines().map((line) => this.matches(line, productId, variantName, size)
      ? { ...line, quantity: safeQuantity }
      : line));
  }

  increase(productId: number, variantName?: string, size?: string): void {
    const line = this.storedLines().find((item) => this.matches(item, productId, variantName, size));
    if (line) this.setQuantity(productId, variantName, line.quantity + 1, size);
  }

  decrease(productId: number, variantName?: string, size?: string): void {
    const line = this.storedLines().find((item) => this.matches(item, productId, variantName, size));
    if (line) this.setQuantity(productId, variantName, line.quantity - 1, size);
  }

  remove(productId: number, variantName?: string, size?: string): void {
    this.updateLines(this.storedLines().filter((line) => !this.matches(line, productId, variantName, size)));
  }

  clear(): void {
    this.updateLines([]);
  }

  private matches(line: StoredCartLine, productId: number, variantName?: string, size?: string): boolean {
    return line.productId === productId && line.variantName === variantName && line.size === size;
  }

  private updateLines(lines: StoredCartLine[]): void {
    this.storedLines.set(lines);
    this.persist();
  }

  private restore(): StoredCartLine[] {
    try {
      if (typeof localStorage === 'undefined') return [];
      const value: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
      if (!Array.isArray(value)) return [];
      return value.flatMap((candidate: unknown) => {
        if (!candidate || typeof candidate !== 'object') return [];
        const line = candidate as Partial<StoredCartLine>;
        const product = this.products.products.find((item) => item.id === line.productId);
        if (!product || !Number.isSafeInteger(line.quantity) || (line.quantity ?? 0) < 1) return [];
        if (line.variantName !== undefined && (typeof line.variantName !== 'string' ||
          !product.variants.some((variant) => variant.name === line.variantName))) return [];
        if (product.sizes?.length ? (typeof line.size !== 'string' || !product.sizes.includes(line.size)) : line.size !== undefined) return [];
        return [{ productId: product.id, ...(line.variantName ? { variantName: line.variantName } : {}), ...(line.size ? { size: line.size } : {}), quantity: line.quantity! }];
      });
    } catch {
      return [];
    }
  }

  private persist(): void {
    try {
      if (typeof localStorage !== 'undefined') localStorage.setItem(STORAGE_KEY, JSON.stringify(this.storedLines()));
    } catch {
      // The cart remains usable in memory when browser storage is unavailable.
    }
  }
}
