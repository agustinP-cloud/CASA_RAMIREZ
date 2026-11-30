/* DATOS DE EJEMPLO.
   Cambialos por los de tu base casa_ramirez (tablas usuario/rol, categoria, producto y stock).
   Los cambios que se hagan en la página se guardan solo en el navegador de quien la usa. */
const DATOS_INICIALES = {
  usuarios: [
    { id_usuario: 1, usuario: 'dueno',          clave: '1234', nombre: 'Dueño',          rol: 'dueño',          id_sucursal: 1 },
    { id_usuario: 2, usuario: 'administrativa', clave: '1234', nombre: 'Administrativa', rol: 'administrativa', id_sucursal: 1 },
    { id_usuario: 3, usuario: 'mostrador',      clave: '1234', nombre: 'Mostrador',      rol: 'mostrador',       id_sucursal: 1 }
  ],
  categorias: [
    { id_categoria: 1, nombre: 'Ferretería liviana' },
    { id_categoria: 2, nombre: 'Limpieza' },
    { id_categoria: 3, nombre: 'Librería' }
  ],
  productos: [
    { id_producto: 1, id_categoria: 1, codigo_barras: '7791000000011', nombre: 'Martillo 500 g',          unidad_venta: 'unidad', costo: 4200,  precio: 6500,  activo: 1 },
    { id_producto: 2, id_categoria: 1, codigo_barras: '7791000000028', nombre: 'Destornillador Phillips', unidad_venta: 'unidad', costo: 1800,  precio: 2900,  activo: 1 },
    { id_producto: 3, id_categoria: 1, codigo_barras: null,            nombre: 'Cable unipolar 2,5 mm',   unidad_venta: 'metro',  costo: 350,   precio: 600,   activo: 1 },
    { id_producto: 4, id_categoria: 2, codigo_barras: '7791000000035', nombre: 'Lavandina 1 L',           unidad_venta: 'unidad', costo: 900,   precio: 1500,  activo: 1 },
    { id_producto: 5, id_categoria: 2, codigo_barras: '7791000000042', nombre: 'Detergente 750 ml',       unidad_venta: 'unidad', costo: 1300,  precio: 2100,  activo: 1 },
    { id_producto: 6, id_categoria: 3, codigo_barras: '7791000000059', nombre: 'Cuaderno rayado 48 h',    unidad_venta: 'unidad', costo: 1500,  precio: 2500,  activo: 1 },
    { id_producto: 7, id_categoria: 3, codigo_barras: '7791000000066', nombre: 'Lapicera azul',           unidad_venta: 'unidad', costo: 250,   precio: 450,   activo: 1 }
  ],
  stock: [
    { id_producto: 1, id_sucursal: 1, cantidad: 3,   stock_minimo: 5 },
    { id_producto: 2, id_sucursal: 1, cantidad: 12,  stock_minimo: 5 },
    { id_producto: 3, id_sucursal: 1, cantidad: 40,  stock_minimo: 20 },
    { id_producto: 4, id_sucursal: 1, cantidad: 2,   stock_minimo: 10 },
    { id_producto: 5, id_sucursal: 1, cantidad: 20,  stock_minimo: 8 },
    { id_producto: 6, id_sucursal: 1, cantidad: 6,   stock_minimo: 15 },
    { id_producto: 7, id_sucursal: 1, cantidad: 40,  stock_minimo: 20 }
  ]
};
