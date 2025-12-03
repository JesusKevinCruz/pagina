import React, { useState } from 'react';
import { Menu, X, User } from 'lucide-react';
import { PaginaActual } from '../tipos';
import { usarContexto } from '../contexto/ContextoGlobal';

interface Props {
  paginaActual: PaginaActual;
  setPagina: (p: PaginaActual) => void;
}

const BarraNavegacion: React.FC<Props> = ({ paginaActual, setPagina }) => {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const { usuarioAdmin } = usarContexto();

  const claseLink = (pagina: PaginaActual) => 
    `cursor-pointer px-3 py-2 rounded-lg transition-all duration-300 font-medium ${
      paginaActual === pagina ? 'text-indigo-600 bg-indigo-50 shadow-sm' : 'text-gray-600 hover:text-indigo-500 hover:bg-gray-50'
    }`;

  const navegar = (p: PaginaActual) => {
    setPagina(p);
    setMenuAbierto(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200/50 supports-[backdrop-filter]:bg-white/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer gap-2 group" 
            onClick={() => navegar('inicio')}
          >
            <div className="w-10 h-10 bg-gradient-to-tr from-indigo-600 to-violet-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/30 group-hover:shadow-indigo-500/50 transition-all duration-300 transform group-hover:rotate-6 overflow-hidden">
                <img 
                  src="/imagenes/icono.jpg" 
                  alt="TecnoFix Logo" 
                  className="w-full h-full object-cover"
                />
            </div>
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 tracking-tight">
              Tecno<span className="text-indigo-600">Fix</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 items-center">
            <span onClick={() => navegar('inicio')} className={claseLink('inicio')}>Inicio</span>
            <span onClick={() => navegar('catalogo')} className={claseLink('catalogo')}>Productos</span>
            <span onClick={() => navegar('servicios')} className={claseLink('servicios')}>Servicios</span>
            <span onClick={() => navegar('contacto')} className={claseLink('contacto')}>Contacto</span>
            
            <button 
              onClick={() => navegar('admin')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 ${
                usuarioAdmin 
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-emerald-500/30' 
                  : 'bg-gradient-to-r from-slate-800 to-slate-900 text-white shadow-slate-500/30 hover:shadow-slate-500/40'
              }`}
            >
              <User size={16} />
              {usuarioAdmin ? 'Panel Admin' : 'Mi Cuenta'}
            </button>
          </div>

          {/* Mobile Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setMenuAbierto(!menuAbierto)}
              className="text-gray-600 hover:text-indigo-600 focus:outline-none p-2"
            >
              {menuAbierto ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuAbierto && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-gray-100 absolute w-full shadow-2xl z-50">
          <div className="px-4 pt-4 pb-6 space-y-2 flex flex-col">
            <button onClick={() => navegar('inicio')} className="block px-4 py-3 text-left text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl font-medium">Inicio</button>
            <button onClick={() => navegar('catalogo')} className="block px-4 py-3 text-left text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl font-medium">Productos</button>
            <button onClick={() => navegar('servicios')} className="block px-4 py-3 text-left text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl font-medium">Servicios</button>
            <button onClick={() => navegar('contacto')} className="block px-4 py-3 text-left text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl font-medium">Contacto</button>
            <button onClick={() => navegar('admin')} className="block px-4 py-3 text-left text-white bg-indigo-600 rounded-xl font-bold mt-4 shadow-lg shadow-indigo-200">
              {usuarioAdmin ? 'Ir al Panel' : 'Iniciar Sesión'}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default BarraNavegacion;