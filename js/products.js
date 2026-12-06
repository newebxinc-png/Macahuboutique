/* =====================================================================
   CONFIGURACIÓN DE MACAHU BOUTIQUE
   Todo lo que tienes que cambiar está en este archivo.
   Los textos que dicen [COMPLETAR] se resaltan en la página hasta que los llenes.
   ===================================================================== */
window.MACAHU = {
  biz: {
    name: "Macahu Boutique",
    legalName: "[COMPLETAR: nombre legal del titular o razón social]",
    nit: "[COMPLETAR: NIT o cédula]",
    address: "[COMPLETAR: dirección]",
    city: "Cali, Valle del Cauca, Colombia",
    email: "[COMPLETAR: correo electrónico]",
    whatsapp: "573000000000",              // con código de país, sin + ni espacios
    whatsappLabel: "+57 300 000 0000",
    instagram: "macahuboutique",
    hours: "Lunes a sábado, 10 a. m. a 7 p. m.",
    updated: "16 de noviembre de 2026",    // fecha de actualización de los textos legales
    returnWindow: "[COMPLETAR: días para cambios, ej. 8]",
    warranty: "[COMPLETAR: plazo de garantía, ej. 30 días]"
  },
  payments: ["Transferencia bancaria", "Nequi", "Daviplata", "Contra entrega (según ciudad)"],
  categories: [
    { id: "Anillos",     a: "#B4BA68", b: "#6F7632" },
    { id: "Juegos",      a: "#8E9640", b: "#4F5522" },
    { id: "Choker",      a: "#6F7632", b: "#2F3414" },
    { id: "Tobilleras",  a: "#C6CB8E", b: "#8E9640" },
    { id: "Pulseras",    a: "#A9AF55", b: "#5A6128" },
    { id: "Simuladores", a: "#D3B77F", b: "#8A7440" }
  ],
  /* PRODUCTOS: mientras esté vacío, la tienda muestra "Esperando productos".
     Agrega los tuyos con el generador (abre admin.html) o copia este formato:

     { id: 1, name: "Anillo Hoja", cat: "Anillos", price: 38000, oldPrice: 45000,
       tag: "Nuevo", image: "assets/anillo-hoja.jpg",
       desc: "Anillo ajustable, baño dorado. Material: ...", soldOut: false }

     - cat debe ser una de las categorías de arriba.
     - oldPrice, tag, image, desc y soldOut son opcionales. */
  products: []
};
