// app.js
import promptSync from 'prompt-sync';
import { ConsoleUI } from './ui/ConsoleUI.js';
import { Catalogo } from './domain/Catalogo.js';
import { Tienda } from './core/Tienda.js';
import { Cliente } from './domain/Cliente.js';
import { TicketService } from './services/TicketService.js';
import { ReporteService } from './services/ReporteService.js';
import { productosSemilla } from './data/productos.js';

const prompt = promptSync();

function leerTexto(mensaje) {
  while (true) {
    const input = prompt(ConsoleUI.colors.text(mensaje)).trim();
    if (input === '') {
      ConsoleUI.logError('Entrada vacía. Por favor, ingrese un valor.');
      continue;
    }
    return input;
  }
}

function leerEntero(mensaje, min = null) {
  while (true) {
    const input = prompt(ConsoleUI.colors.text(mensaje)).trim();
    if (input === '') {
      ConsoleUI.logError('Entrada vacía.');
      continue;
    }
    const num = Number(input);
    if (!Number.isInteger(num)) {
      ConsoleUI.logError('Debe ingresar un número entero.');
      continue;
    }
    if (min !== null && num < min) {
      ConsoleUI.logError(`El valor debe ser ≥ ${min}.`);
      continue;
    }
    return num;
  }
}

function mostrarMenu() {
  ConsoleUI.header();
  const opciones = [
    'Registrar venta',
    'Listar productos',
    'Buscar producto',
    'Ver carrito',
    'Calcular total',
    'Generar ticket',
    'Reportes',
    'Salir'
  ];
  ConsoleUI.menu(opciones);
}

async function main() {
  const catalogo = new Catalogo(productosSemilla);
  const tienda = new Tienda('Delicia', catalogo);
  let cliente = null;

  mostrarMenu();
  let opcion = leerEntero('➤ Seleccione una opción: ', 1);

  while (opcion !== 8) {
    try {
      switch (opcion) {
        case 1:
          if (!cliente) {
            const nombre = leerTexto('👤 Nombre del cliente: ');
            cliente = new Cliente(nombre);
          }
          ConsoleUI.logInfo('Ingrese ID o nombre del producto (escriba "0" para salir)');
          while (true) {
            const input = leerTexto('🆔 ID o nombre del producto (0 para salir): ');
            if (input === '0') break;

            let producto = null;
            const idNum = Number(input);
            if (!isNaN(idNum) && Number.isInteger(idNum) && idNum > 0) {
              producto = catalogo.buscarPorId(idNum);
            }
            if (!producto) {
              producto = catalogo.buscarPorNombre(input);
            }

            if (!producto) {
              ConsoleUI.logError(`Producto "${input}" no encontrado.`);
              continue;
            }

            const cantidad = leerEntero(`🔢 Cantidad de "${producto.nombre}": `, 1);
            tienda.agregarAlCarritoPorId(producto.id, cantidad);
            ConsoleUI.logSuccess(`Producto agregado al carrito.`);
          }
          break;

        case 2:
          ConsoleUI.header('CATÁLOGO', 'catalogo');
          const prodHeaders = ['ID', 'Producto', 'Precio', 'Categoría'];
          const prodRows = catalogo.listar().map(p => [
            p.id,
            p.nombre,
            ConsoleUI.formatPrice(p.precio),
            p.categoria
          ]);
          ConsoleUI.table(prodHeaders, prodRows, [4, 20, 10, 15]);
          break;

        case 3:
          const query = leerTexto('🔍 Nombre del producto: ');
          const encontrado = catalogo.buscarPorNombre(query);
          ConsoleUI.header('RESULTADO DE BÚSQUEDA', 'busqueda');
          if (encontrado) {
            ConsoleUI.logSuccess(`Encontrado: ${encontrado.nombre}`);
            console.log(`Precio: ${ConsoleUI.formatPrice(encontrado.precio)}`);
            console.log(`Categoría: ${encontrado.categoria}`);
          } else {
            ConsoleUI.logError('Producto no encontrado.');
          }
          break;

        case 4:
          const items = tienda.carrito.items();
          ConsoleUI.header('CARRITO ACTUAL', 'carrito');
          if (items.length === 0) {
            ConsoleUI.logInfo('El carrito está vacío.');
          } else {
            const cartHeaders = ['Producto', 'Cant.', 'Precio', 'Subtotal'];
            const cartRows = items.map(i => [
              i.producto.nombre,
              i.cantidad,
              ConsoleUI.formatPrice(i.producto.precio),
              ConsoleUI.formatPrice(i.subtotal())
            ]);
            ConsoleUI.table(cartHeaders, cartRows, [20, 6, 10, 12]);
          }
          break;

        case 5:
          if (tienda.carrito.items().length === 0) {
            ConsoleUI.logError('El carrito está vacío.');
          } else {
            ConsoleUI.header('RESUMEN DE TOTALES', 'totales');
            const sub = tienda.carrito.subtotal();
            const desc = tienda.carrito.descuentoEscalonado();
            const igv = tienda.carrito.igv();
            const total = tienda.carrito.total();
            console.log(ConsoleUI.colors.accent(`Subtotal:    ${ConsoleUI.formatPrice(sub)}`));
            console.log(ConsoleUI.colors.warning(`Descuento:   ${ConsoleUI.formatPrice(desc)}`));
            console.log(ConsoleUI.colors.info(`IGV (18%):   ${ConsoleUI.formatPrice(igv)}`));
            console.log(ConsoleUI.colors.success(`TOTAL:       ${ConsoleUI.formatPrice(total)}`));
          }
          break;

        case 6: // Generar ticket → FINALIZA LA COMPRA
          if (!cliente) {
            ConsoleUI.logError('Debe registrar al menos una venta antes de generar ticket.');
          } else if (tienda.carrito.items().length === 0) {
            ConsoleUI.logError('El carrito está vacío. No se puede generar ticket.');
          } else {
            TicketService.render(tienda, cliente);
            tienda.finalizarCompra(cliente); // ← ¡Venta registrada!
            ConsoleUI.logSuccess('✅ Venta registrada exitosamente.');
          }
          break;

        case 7:
          ConsoleUI.header('REPORTES', 'reportes');
          ConsoleUI.logInfo('🔝 Top 3 productos más caros:');
          ReporteService.topMasCaros(catalogo).forEach(p => {
            console.log(` • ${p.nombre} — ${ConsoleUI.formatPrice(p.precio)}`);
          });

          ConsoleUI.divider();
          const vendidos = ReporteService.masVendidos(tienda.ventas);
          ConsoleUI.logInfo('🔥 Más vendidos en esta sesión:');
          if (vendidos.length === 0) {
            console.log('   Aún no hay ventas.');
          } else {
            vendidos.forEach(v => {
              console.log(` • ${v.producto.nombre} — ${v.totalCantidad} unidades`);
            });
          }

          ConsoleUI.divider();
          const resumen = ReporteService.resumenCarrito(tienda.carrito);
          ConsoleUI.logInfo('🛒 Resumen del carrito actual:');
          console.log(` • Total de ítems: ${resumen.totalItems}`);
          console.log(` • Monto acumulado: ${ConsoleUI.formatPrice(resumen.monto)}`);
          break;

        default:
          ConsoleUI.logError('Opción no válida. Por favor, seleccione del 1 al 8.');
          break;
      }
    } catch (err) {
      ConsoleUI.logError(`Error: ${err.message}`);
    }

    console.log();
    mostrarMenu();
    opcion = leerEntero('➤ Seleccione una opción: ', 1);
  }

  ConsoleUI.header();
  ConsoleUI.logSuccess('¡Gracias por usar Mini‑ERP Delicia! 🥐✨');
}

main();