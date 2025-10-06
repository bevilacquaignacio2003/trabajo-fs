const fs = require('fs');

const args = process.argv.slice(2);

if (args.length < 2) {
  console.log('Usar: node copiarArchivo.js <archivoOrigen> <archivoDestino>');
  process.exit(1);
}

const [archivoOrigen, archivoDestino] = args;

if (!fs.existsSync(archivoOrigen)) {
  console.error(` El archivo de origen "${archivoOrigen}" no existe.`);
  process.exit(1);
}

let contenido;
try {
  contenido = fs.readFileSync(archivoOrigen, 'utf8');
} catch (err) {
  console.error(` No se pudo leer el archivo "${archivoOrigen}"`);
  process.exit(1);
}

try {
  fs.writeFileSync(archivoDestino, contenido);
  console.log(` Contenido copiado de "${archivoOrigen}" a "${archivoDestino}"`);
} catch (err) {
  console.error(` No se pudo escribir en el archivo "${archivoDestino}"`);
}
