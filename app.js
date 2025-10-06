const fs = require('fs');

console.log(' Programa iniciado');

function getFechaHora() {
  const ahora = new Date();
  const fecha = ahora.toISOString().slice(0, 10);
  const hora = ahora.toTimeString().slice(0, 8);
  return `[${fecha} ${hora}]`;
}

function escribirLog(mensaje) {
  const linea = `${getFechaHora()} - ${mensaje}\n`;
  fs.appendFileSync('log.txt', linea); 
}

escribirLog('Inicio del programa');
escribirLog('Ejecutando tarea...');

setTimeout(() => {
  escribirLog('Tarea completada');
  console.log('Tarea completada (revisá el archivo log.txt)');
}, 5000);
