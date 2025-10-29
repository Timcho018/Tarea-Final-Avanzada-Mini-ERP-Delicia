import { Producto } from './Producto.js';

export class ItemCarrito {
  constructor(producto, cantidad) {
    if (!(producto instanceof Producto)) throw new Error('Producto inválido');
    if (!Number.isInteger(cantidad) || cantidad <= 0) throw new Error('Cantidad debe ser entero positivo');
    this.producto = producto;
    this.cantidad = cantidad;
  }

  subtotal() {
    return this.producto.precio * this.cantidad;
  }
}