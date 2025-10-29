export class ReporteService {
  static topMasCaros(catalogo, n = 3) {
    return catalogo.topMasCaros(n);
  }

  static masVendidos(ventas) {
    const agrupado = {};
    ventas.forEach(v => {
      const key = v.producto.id;
      if (!agrupado[key]) {
        agrupado[key] = { ...v, totalCantidad: 0 };
      }
      agrupado[key].totalCantidad += v.cantidad;
    });
    return Object.values(agrupado)
      .sort((a, b) => b.totalCantidad - a.totalCantidad)
      .slice(0, 3);
  }

  static resumenCarrito(carrito) {
    const items = carrito.items();
    const totalItems = items.reduce((sum, i) => sum + i.cantidad, 0);
    const monto = carrito.subtotal();
    return { totalItems, monto };
  }
}