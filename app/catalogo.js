// Catálogo de la app de Farmacias Nacional.
// Para cambiar productos, precios u ofertas, edita este archivo y guarda.
// Las fechas van en formato AAAA-MM-DD. Una oferta se muestra solo entre "desde" y "hasta".
// OJO: estos productos son de EJEMPLO. Cámbialos por los reales antes de compartir la app.

window.CATALOGO = {
  pruebas: true, // ponlo en false cuando los productos sean los reales

  productos: [
    { id: 'p1', nombre: 'Solarix FPS 50 crema 60 g', categoria: 'Protección solar', precio: 12990, oferta: 'o1' },
    { id: 'p2', nombre: 'Repelex spray 100 ml', categoria: 'Verano', precio: 6490, oferta: 'o1' },
    { id: 'p3', nombre: 'Hidrasal sales de rehidratación x4', categoria: 'Verano', precio: 3290, oferta: 'o4' },
    { id: 'p4', nombre: 'Paracetol 500 mg x16 comprimidos', categoria: 'Dolor y fiebre', precio: 1990 },
    { id: 'p5', nombre: 'Vetcalm perros x10 comprimidos', categoria: 'Veterinaria', precio: 8900 }
  ],

  ofertas: [
    { id: 'o1', nombre: '3ª unidad al costo', detalle: 'Lleva 3 y la tercera sale a precio de costo en protectores solares y repelentes.', desde: '2026-12-01', hasta: '2027-02-28' },
    { id: 'o2', nombre: 'Cupón Club Nacional', detalle: 'Junta 3 vales de $10.000 o más y recibe un cupón de 10% (tope $2.500) en tu próxima compra sobre $15.000.', desde: '2026-12-01', hasta: '2027-12-31' },
    { id: 'o3', nombre: 'Bienvenida por WhatsApp', detalle: '10% en tu primera compra sobre $20.000 por WhatsApp.', desde: '2026-11-01', hasta: '2027-03-31' },
    { id: 'o4', nombre: 'Por vencer: Hidrasal 30%', detalle: '30% en Hidrasal lote HS2407 (vence en marzo 2027).', desde: '2026-12-15', hasta: '2027-01-31' },
    { id: 'o5', nombre: 'Miércoles adulto mayor', detalle: '10% los miércoles para mayores de 60, mostrando tu carnet.', desde: '2027-01-06', hasta: '2027-12-31' }
  ],

  farmacia: {
    whatsapp: '56956975417',
    whatsappVisible: '+56 9 5697 5417',
    correo: 'farmaciasnacionalnunoa@gmail.com',
    correoRecetas: 'recetasfarnac2@gmail.com',
    direccion: 'Av. Vicuña Mackenna 848, Ñuñoa',
    director: 'Patricio González, Q.F.'
  }
};
