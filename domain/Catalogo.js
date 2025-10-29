import { Producto } from './Producto.js';

export class Catalogo {
  #map = new Map();

  constructor(productos = []) {
    productos.forEach(p => this.#map.set(p.id, p));
  }

  agregar(p) {
    this.#map.set(p.id, p);
  }

  listar() {
    return Array.from(this.#map.values());
  }

  buscarPorId(id) {
    return this.#map.get(id) || null;
  }

  buscarPorNombre(nombre) {
    const query = nombre.trim().toLowerCase();
    return this.listar().find(p => p.nombre.toLowerCase().includes(query)) || null;
  }

  topMasCaros(n = 3) {
    return this.listar()
      .sort((a, b) => b.precio - a.precio)
      .slice(0, n);
  }
}