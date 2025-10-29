import { ItemCarrito } from './ItemCarrito.js';

export class Carrito {
  #items = [];

  agregar(producto, cantidad) {
    const existente = this.#items.find(i => i.producto.id === producto.id);
    if (existente) {
      existente.cantidad += cantidad;
    } else {
      this.#items.push(new ItemCarrito(producto, cantidad));
    }
  }

  eliminarPorId(id) {
    this.#items = this.#items.filter(i => i.producto.id !== id);
  }

  vaciar() {
    this.#items = [];
  }

  items() {
    return [...this.#items];
  }

  subtotal() {
    return this.#items.reduce((sum, i) => sum + i.subtotal(), 0);
  }

  descuentoEscalonado() {
    const sub = this.subtotal();
    if (sub >= 100) return sub * 0.15;
    if (sub >= 50) return sub * 0.10;
    if (sub >= 20) return sub * 0.05;
    return 0;
  }

  igv() {
    return (this.subtotal() - this.descuentoEscalonado()) * 0.18;
  }

  total() {
    return this.subtotal() - this.descuentoEscalonado() + this.igv();
  }
}