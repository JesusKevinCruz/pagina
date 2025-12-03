import { Producto, Servicio, Cita } from './tipos';

export const productosIniciales: Producto[] = [
  {
    id: '1',
    nombre: 'Laptop Pro X1 Carbon',
    categoria: 'Computadoras',
    precio: 8500,
    descripcion: 'Ultrabook de diseño premium con chasis de carbono, i7 y 16GB RAM.',
    imagen: '/imagenes/laptop.jpg'
  },
  {
    id: '2',
    nombre: 'PC Gamer TecnoBeast',
    categoria: 'Computadoras',
    precio: 13900,
    descripcion: 'Torre personalizada con RTX 4070, Ryzen 9 y estética Cyberpunk.',
    imagen: '/imagenes/pc.jpg'
  },
  {
    id: '3',
    nombre: 'Kit RAM 32GB RGB',
    categoria: 'Componentes',
    precio: 1100,
    descripcion: 'Memoria DDR5 6000MHz optimizada para alto rendimiento.',
    imagen: '/imagenes/ram.jpg'
  },
  {
    id: '4',
    nombre: 'SSD NVMe 2TB Pro',
    categoria: 'Componentes',
    precio: 1350,
    descripcion: 'Almacenamiento ultra rápido Gen4 para creadores de contenido.',
    imagen: '/imagenes/ssd.jpg'
  },
  {
    id: '5',
    nombre: 'Monitor Curvo 27"',
    categoria: 'Accesorios',
    precio: 2100,
    descripcion: 'Inmersión total 165Hz con panel VA de alto contraste.',
    imagen: '/imagenes/monitor.png'
  },
  {
    id: '6',
    nombre: 'Teclado Mecánico Custom',
    categoria: 'Accesorios',
    precio: 650,
    descripcion: 'Switches lubricados y keycaps PBT de doble inyección.',
    imagen: '/imagenes/teclado.jpg'
  }
];

export const serviciosIniciales: Servicio[] = [
  {
    id: '1',
    titulo: 'Mantenimiento Premium',
    descripcion: 'Limpieza ultrasónica, pasta térmica de alta conductividad y cable management.',
    precioEstimado: 250,
    icono: 'wrench'
  },
  {
    id: '2',
    titulo: 'Reparación de Hardware',
    descripcion: 'Diagnóstico avanzado de placa madre y reemplazo de componentes SMD.',
    precioEstimado: 450,
    icono: 'cpu'
  },
  {
    id: '3',
    titulo: 'Software & Optimización',
    descripcion: 'Instalación limpia de SO, drivers certificados y eliminación de bloatware.',
    precioEstimado: 180,
    icono: 'download'
  },
  {
    id: '4',
    titulo: 'Upgrade Gamer',
    descripcion: 'Asesoría e instalación para llevar tu equipo al siguiente nivel.',
    precioEstimado: 200,
    icono: 'zap'
  }
];

export const citasIniciales: Cita[] = [
  {
    id: '101',
    cliente: 'Carlos Mamani',
    email: 'carlos@example.com',
    servicio: 'Reparación de Hardware',
    fecha: '2023-11-15',
    estado: 'Pendiente'
  },
  {
    id: '102',
    cliente: 'Lucía Vargas',
    email: 'lucia@example.com',
    servicio: 'Mantenimiento Premium',
    fecha: '2023-11-10',
    estado: 'Completada'
  }
];