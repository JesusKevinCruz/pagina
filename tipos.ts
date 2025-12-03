export interface Producto {
  id: string;
  nombre: string;
  categoria: 'Computadoras' | 'Componentes' | 'Accesorios';
  precio: number;
  descripcion: string;
  imagen: string;
}

export interface Servicio {
  id: string;
  titulo: string;
  descripcion: string;
  precioEstimado: number;
  icono: string;
}

export interface Cita {
  id: string;
  cliente: string;
  email: string;
  servicio: string;
  fecha: string;
  estado: 'Pendiente' | 'Confirmada' | 'Completada';
}

export type PaginaActual = 'inicio' | 'catalogo' | 'servicios' | 'contacto' | 'admin';