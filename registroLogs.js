const fs = require('fs');
const path = require('path');

const carpetaLogs = 'logs';
const archivoLog = path.join(carpetaLogs, 'app.log');

if (!fs.existsSync(carpetaLogs)) {
  fs.mkdirSync(carpetaLogs);
  console.log(`Carpeta "${carpetaLogs}" creada.`);
}

const ahora = new Date();
const fecha = ahora.toISOString().slice(0, 10);
const hora = ahora.toTimeString().slice(0, 8);
const linea = `[${fecha} ${hora}] - Ejecución exitosa\n`;

fs.appendFileSync(archivoLog, linea);
console.log(`Línea agregada al log: "${linea.trim()}"`);

function mostrarUltimasEjecuciones(cantidad = 5) {
  if (!fs.existsSync(archivoLog)) {
    console.log(' No hay registros para mostrar.');
    return;
  }

  const contenido = fs.readFileSync(archivoLog, 'utf8');
  const lineas = contenido.trim().split('\n');
  const ultimas = lineas.slice(-cantidad);

  console.log(`\nÚltimas ${ultimas.length} ejecuciones:`);
  ultimas.forEach(l => console.log(l));
}

mostrarUltimasEjecuciones();
