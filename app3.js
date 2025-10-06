const fs = require('fs');
const archivo = 'contactos.json';

if (!fs.existsSync(archivo)) {
  const contenidoInicial = [
    {
      nombre: "Juan Pérez",
      telefono: "123-456-7890",
      email: "juan@example.com"
    }
  ];
  fs.writeFileSync(archivo, JSON.stringify(contenidoInicial, null, 2));
  console.log('Archivo contactos.json creado con contenido inicial.');
}

function leerContactos() {
  const data = fs.readFileSync(archivo, 'utf8');
  return JSON.parse(data);
}

function mostrarContactos() {
  const contactos = leerContactos();
  console.log('\nLista de contactos:');
  contactos.forEach((c, i) => {
    console.log(`${i + 1}. ${c.nombre} | ${c.telefono} | ${c.email}`);
  });
}

function agregarContacto(nombre, telefono, email) {
  const contactos = leerContactos();
  contactos.push({ nombre, telefono, email });
  fs.writeFileSync(archivo, JSON.stringify(contactos, null, 2));
  console.log(`Contacto "${nombre}" agregado.`);
}

function eliminarContacto(nombre) {
  let contactos = leerContactos();
  const longitudInicial = contactos.length;
  contactos = contactos.filter(c => c.nombre !== nombre);

  if (contactos.length === longitudInicial) {
    console.log(`No se encontró el contacto "${nombre}".`);
  } else {
    fs.writeFileSync(archivo, JSON.stringify(contactos, null, 2));
    console.log(`Contacto "${nombre}" eliminado.`);
  }
}

agregarContacto('Carlos López', '987-654-3210', 'carlos@example.com');
mostrarContactos();
eliminarContacto('Juan Pérez');
mostrarContactos();
