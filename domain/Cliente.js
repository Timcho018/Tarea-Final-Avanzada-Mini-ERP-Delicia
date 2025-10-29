export class Cliente {
  constructor(nombre) {
    this.nombre = nombre;
    this.historial = [];
  }

  agregarCompra(item) {
    this.historial.push({ ...item });
  }

  totalGastado() {
    return this.historial.reduce((sum, i) => sum + i.subtotal(), 0);
  }
}