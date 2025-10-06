const fs = require('fs');

console.log('🚀 Programa iniciado');

const args = process.argv.slice(2);

if (args.length < 2) {
  console.log('Usar: node contadorPalabras.js <archivo> <palabra>');
  process.exit(1);
}

const [nombreArchivo, palabra] = args;

let contenido;
try {
  contenido = fs.readFileSync(nombreArchivo, 'utf8');
} catch (err) {
  console.error(`No se pudo leer el archivo "${nombreArchivo}"`);
  process.exit(1);
}

const regex = new RegExp(`\\b${palabra}\\b`, 'gi');
const coincidencias = contenido.match(regex);
const cantidad = coincidencias ? coincidencias.length : 0;

console.log(`La palabra "${palabra}" aparece ${cantidad} veces en el archivo "${nombreArchivo}".`);
