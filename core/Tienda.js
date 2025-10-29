// core/Tienda.js
import { Carrito } from '../domain/Carrito.js';

export class Tienda {
  constructor(nombre, catalogo) {
    this.nombre = nombre;
    this.catalogo = catalogo;
    this.carrito = new Carrito();
    this.ventas = [];
  }

  agregarAlCarritoPorId(id, cantidad) {
    const prod = this.catalogo.buscarPorId(id);
    if (!prod) throw new Error('Producto no encontrado. Verifique el ID.');
    this.carrito.agregar(prod, cantidad);
  }

  finalizarCompra(cliente) {
    const items = this.carrito.items();
    items.forEach(item => {
      this.ventas.push({ ...item });
      cliente.agregarCompra(item);
    });
    this.carrito.vaciar();
  }
}