/*1.1 Clase base: Usuario
Creen la clase Usuario con las siguientes caracteristicas:
• El constructor recibe nombre, email y rol. El rol tiene un valor por defecto: "cliente".
• Una propiedad activo que inicia siempre en true — no se recibe como argumento.
• Un metodo saludo() que retorna una presentacion con nombre y rol.
• Un metodo desactivar() que cambia activo a false y retorna un mensaje confirmando el cambio.
• Un metodo resumen() que retorna nombre, email, rol y si la cuenta esta activa o inactiva.*/

function Usuario(nombre, email, rol = "cliente") {
  this.nombre = nombre;
  this.email = email;
  this.rol = rol;
  this.activo = true;
  this.saludo = function () {
    return "Hola, soy " + this.nombre + " y mi rol es " + this.rol + ".";
  };
  this.desactivar = function () {
    this.activo = false;
    return "Usuario desactivado.";
  };
  this.resumen = function () {
    return (
      "Nombre: " +
      this.nombre +
      ", Email: " +
      this.email +
      ", Rol: " +
      this.rol +
      ", Activo: " +
      this.activo
    );
  };
}

/*1.2 Clase extendida: UsuarioVIP
UsuarioVIP hereda de Usuario y representa un cliente con beneficios especiales:
• Recibe nombre, email y membresia (ejemplo: "Gold", "Platinum").
• Llama al constructor padre con los valores que corresponden. El rol queda fijo como "cliente VIP".
• Sobreescribe saludo() para incluir el nivel de membresia en el mensaje.
• Agrega un metodo beneficios() que retorna una descripcion de las ventajas del nivel.*/

function UsuarioVIP(nombre, email, membresia) {
  Usuario.call(this, nombre, email, "cliente VIP");
  this.membresia = membresia;
  this.saludo = function () {
    return (
      "Hola, soy " +
      this.nombre +
      ", mi rol es " +
      this.rol +
      " y mi membresia es " +
      this.membresia +
      "."
    );
  };
  this.beneficios = function () {
    if (this.membresia === "Gold") {
      return "Beneficios Gold: Envío gratis y descuentos exclusivos.";
    } else if (this.membresia === "Platinum") {
      return "Beneficios Platinum: Todo lo de Gold + acceso anticipado a ofertas.";
    } else {
      return "Beneficios desconocidos para esta membresia.";
    }
  };
}

// Prueba de las clases
let usuario1 = new Usuario("Ana", "ana@example.com");
let usuario2 = new UsuarioVIP("Carlos", "carlos@example.com", "Gold");
console.log(usuario1.saludo());
console.log(usuario1.resumen());
console.log(usuario1.desactivar());
console.log(usuario2.saludo());
console.log(usuario2.resumen());
console.log(usuario2.beneficios());

/*1.3 Exportar el modulo
Exporten ambas clases desde usuario.js para que otros archivos puedan usarlas. Piensen: ¿que necesita
saber el exterior de este archivo, y que puede quedarse adentro?*/
module.exports = {
  Usuario: Usuario,
  UsuarioVIP: UsuarioVIP,
};

/*2.1 Clase base: Producto
Creen la clase Producto:
• El constructor recibe nombre, precio y categoria.
• Un metodo calcularTotal() que retorna el precio con IVA incluido (19%).
• Un metodo aplicarDescuento(porcentaje) que retorna el precio con ese descuento aplicado, sin modificar el
precio original.
• Un metodo resumen() que retorna nombre, categoria y precio base.
• Un metodo tarjeta() que retorna nombre, categoria y precio con IVA — el texto que apareceria en una
tienda.*/

function Producto(nombre, precio, categoria) {
  this.nombre = nombre;
  this.precio = precio;
  this.categoria = categoria;
  this.calcularTotal = function () {
    return this.precio * 1.19;
  };
  this.aplicarDescuento = function (porcentaje) {
    return this.precio * (1 - porcentaje / 100);
  };
  this.resumen = function () {
    return (
      "Nombre: " +
      this.nombre +
      ", Categoría: " +
      this.categoria +
      ", Precio: " +
      this.precio
    );
  };
  this.tarjeta = function () {
    return (
      "Nombre: " +
      this.nombre +
      ", Categoría: " +
      this.categoria +
      ", Precio con IVA: " +
      this.calcularTotal()
    );
  };
}

/*2.2 Clase extendida: ProductoDigital
ProductoDigital hereda de Producto. En Colombia, los productos digitales no aplican IVA:
• Recibe nombre, precio y licencia (ejemplo: "mensual", "anual", "de por vida").
• Sobreescribe calcularTotal() — los productos digitales no tienen IVA.
• Sobreescribe tarjeta() para incluir el tipo de licencia en el texto.*/

function ProductoDigital(nombre, precio, licencia) {
  Producto.call(this, nombre, precio, "digital");
  this.licencia = licencia;
  this.calcularTotal = function () {
    return this.precio; // Sin IVA para productos digitales
  };
  this.tarjeta = function () {
    return (
      "Nombre: " +
      this.nombre +
      ", Categoría: " +
      this.categoria +
      ", Precio: " +
      this.precio +
      ", Licencia: " +
      this.licencia
    );
  };
}

/*2.3 Exportar el modulo
Exporten las dos clases desde producto.js.*/
module.exports = {
  Producto: Producto,
  ProductoDigital: ProductoDigital,
};

/*3.1 Importar los modulos
Importen todas las clases que necesiten desde usuario.js y producto.js. Recuerden que la ruta empieza
con ./ porque los archivos estan en la misma carpeta.*/
const { Usuario, UsuarioVIP } = require("./usuario");
const { Producto, ProductoDigital } = require("./producto");

/*3.2 Simular la tienda
Con las clases importadas, construyan el siguiente escenario:
1. Creen al menos tres usuarios: un cliente regular, un administrador y un UsuarioVIP.
2. Creen al menos cuatro productos: dos fisicos de categorias distintas y dos digitales con diferentes tipos
de licencia.
3. Desactiven uno de los usuarios y verifiquen que resumen() lo refleja.
4. Apliquen un descuento de 20% a uno de los productos fisicos e impriman el precio resultante.
5. Impriman la tarjeta() de todos los productos.
6. Impriman el resumen() de todos los usuarios.*/

let cliente = new Usuario("Laura", "laura@example.com");
let administrador = new Usuario("Miguel", "miguel@example.com");
let vip = new UsuarioVIP("Sofia", "sofia@example.com", "Platinum");

let producto1 = new Producto("Laptop", 1000, "Electrónica");
let producto2 = new Producto("Libro", 20, "Educación");
let producto3 = new ProductoDigital("Software", 50, "Mensual");
let producto4 = new ProductoDigital("E-book", 15, "De por vida");

cliente.desactivar();
producto1.aplicarDescuento(20);

console.log(cliente.resumen());
console.log(administrador.resumen());
console.log(vip.resumen());

console.log(producto1.aplicarDescuento(20));
console.log(producto2.tarjeta());
console.log(producto3.tarjeta());
console.log(producto4.tarjeta());

/*3.3 Reto adicional
Si terminan antes del tiempo: Agreguen una funcion calcularTotalCarrito(productos) en
un archivo nuevo utilidades.js. La funcion recibe un array de productos y retorna la suma de
calcularTotal() de cada uno. Importenla en index.js y usela con al menos tres productos.*/
function calcularTotalCarrito(productos) {
  let total = 0;
  for (let producto of productos) {
    total += producto.calcularTotal();
  }
  return total;
}
module.exports = {
  calcularTotalCarrito: calcularTotalCarrito,
};
const { calcularTotalCarrito } = require("./utilidades");
let carrito = [producto1, producto2, producto3];
console.log("Total del carrito: " + calcularTotalCarrito(carrito)); 

