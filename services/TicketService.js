// services/TicketService.js
import { ConsoleUI } from '../ui/ConsoleUI.js';

export class TicketService {
  static render(tienda, cliente) {
    const items = tienda.carrito.items();
    if (items.length === 0) {
      ConsoleUI.logError('El carrito está vacío. No se puede generar ticket.');
      return;
    }

    ConsoleUI.header('TICKET DE COMPRA', 'ticket');
    
    const headers = ['Producto', 'Cant.', 'Precio', 'Subtotal'];
    const rows = items.map(i => [
      i.producto.nombre,
      i.cantidad,
      ConsoleUI.formatPrice(i.producto.precio),
      ConsoleUI.formatPrice(i.subtotal())
    ]);
    ConsoleUI.table(headers, rows, [20, 6, 10, 12]);

    ConsoleUI.divider();
    const sub = tienda.carrito.subtotal();
    const desc = tienda.carrito.descuentoEscalonado();
    const igv = tienda.carrito.igv();
    const total = tienda.carrito.total();

    console.log(ConsoleUI.colors.accent(`Subtotal:       ${ConsoleUI.formatPrice(sub)}`));
    console.log(ConsoleUI.colors.warning(`Descuento:      ${ConsoleUI.formatPrice(desc)}`));
    console.log(ConsoleUI.colors.info(`IGV (18%):      ${ConsoleUI.formatPrice(igv)}`));
    console.log(ConsoleUI.colors.success(`TOTAL FINAL:    ${ConsoleUI.formatPrice(total)}`));
    
    ConsoleUI.divider();
    console.log(ConsoleUI.colors.success('¡Gracias por su compra en Delicia! 🥐☕'));
  }
}