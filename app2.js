const fs = require('fs');

const contenidoInicial = `Nombre: Ignacio Bevilacqua
Edad: 21
Carrera: Programacion
`;

fs.writeFileSync('datos.txt', contenidoInicial);
console.log('Archivo "datos.txt" creado y escrito.');

const contenidoLeido = fs.readFileSync('datos.txt', 'utf8');
console.log('\nContenido del archivo:\n');
console.log(contenidoLeido);

const ahora = new Date();
const fecha = ahora.toISOString().slice(0, 10);
const hora = ahora.toTimeString().slice(0, 8);
const fechaHora = `Fecha de modificación: [${fecha} ${hora}]\n`;

fs.appendFileSync('datos.txt', fechaHora);
console.log('Fecha de modificación agregada.');

fs.renameSync('datos.txt', 'informacion.txt');
console.log('📁 Archivo renombrado a "informacion.txt".');

setTimeout(() => {
  fs.unlinkSync('informacion.txt');
  console.log('Archivo "informacion.txt" eliminado después de 10 segundos.');
}, 10000);
