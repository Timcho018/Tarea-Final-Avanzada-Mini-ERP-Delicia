// ui/ConsoleUI.js
import chalk from 'chalk';

export class ConsoleUI {
  static colors = {
    success: chalk.bold.hex('#4CAF50'),
    error: chalk.bold.hex('#F44336'),
    warning: chalk.hex('#FF9800'),
    info: chalk.hex('#2196F3'),
    accent: chalk.hex('#9C27B0'),
    text: chalk.hex('#E0E0E0')
  };

  static headerColors = {
    default: chalk.bold.hex('#FF7AA2'),
    catalogo: chalk.bold.hex('#4FC3F7'),
    busqueda: chalk.bold.hex('#81C784'),
    carrito: chalk.bold.hex('#FFD54F'),
    totales: chalk.bold.hex('#BA68C8'),
    ticket: chalk.bold.hex('#4DB6AC'),
    reportes: chalk.bold.hex('#7986CB')
  };

  static header(title = "MINI‑ERP DELICIA", context = 'default') {
    const color = this.headerColors[context] || this.headerColors.default;
    const line = '═'.repeat(58);
    console.log(color(`╔${line}╗`));
    console.log(color(`║${this.center(title, 58)}║`));
    console.log(color(`╚${line}╝`));
    console.log();
  }

  static menu(options) {
    console.log(this.colors.accent('MENÚ PRINCIPAL'));
    console.log('─'.repeat(60));
    options.forEach((opt, i) => {
      console.log(`${this.colors.text(i + 1)}. ${opt}`);
    });
    console.log('─'.repeat(60));
  }

  static center(text, width = 58) {
    return text.padStart(Math.floor((width + text.length) / 2)).padEnd(width);
  }

  static logSuccess(msg) {
    console.log(this.colors.success(`✅ ${msg}`));
  }

  static logError(msg) {
    console.log(this.colors.error(`❌ ${msg}`));
  }

  static logInfo(msg) {
    console.log(this.colors.info(`ℹ️  ${msg}`));
  }

  static table(headers, rows, widths) {
    const totalWidth = widths.reduce((a, b) => a + b + 3, -2);
    const separator = '─'.repeat(totalWidth);
    console.log(separator);
    let headerLine = '';
    headers.forEach((h, i) => {
      headerLine += h.padEnd(widths[i]) + ' │ ';
    });
    console.log(headerLine.slice(0, -2));
    console.log(separator);
    rows.forEach(row => {
      let line = '';
      row.forEach((cell, i) => {
        line += String(cell).padEnd(widths[i]) + ' │ ';
      });
      console.log(line.slice(0, -2));
    });
    console.log(separator);
  }

  static formatPrice(num) {
    return `S/${num.toFixed(2)}`;
  }

  static divider(char = '─', len = 60) {
    console.log(chalk.dim(char.repeat(len)));
  }
}