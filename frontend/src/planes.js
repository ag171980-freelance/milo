// Planes y precios que se muestran en la home. Montos en centavos, como en el resto del sistema.
// El precio de lanzamiento es para los primeros LANZAMIENTO.locales, durante LANZAMIENTO.meses.
export const LANZAMIENTO = { locales: 10, meses: 6 };

export const PLANES = [
  {
    id: 'sin_dominio',
    nombre: 'Sin dominio propio',
    detalle: 'Tu página funciona dentro de Carilla, con el nombre de tu local al final de la dirección.',
    lanzamiento: 1000000,
    normal: 1500000,
  },
  {
    id: 'con_dominio',
    nombre: 'Con dominio propio',
    detalle: 'Tus clientes entran con tu propia dirección, tipo tulocal.com.ar. La tramitamos nosotros y el registro se paga aparte.',
    lanzamiento: 1500000,
    normal: 2000000,
  },
];
