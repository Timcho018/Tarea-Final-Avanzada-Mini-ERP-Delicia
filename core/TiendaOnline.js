import { Tienda } from './Tienda.js';

export class TiendaOnline extends Tienda {
  calcularEnvio() {
    return 5.0;
  }

  // Puedes extender finalizarCompra si necesitas incluir envío en ticket
}