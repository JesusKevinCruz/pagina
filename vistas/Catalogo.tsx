import React, { useState } from 'react';
import { Search, Filter, ShoppingCart, Tag } from 'lucide-react';
import { usarContexto } from '../contexto/ContextoGlobal';

const Catalogo: React.FC = () => {
  const { productos } = usarContexto();
  const [filtroCategoria, setFiltroCategoria] = useState<string>('Todas');
  const [busqueda, setBusqueda] = useState('');

  const categorias = ['Todas', 'Computadoras', 'Componentes', 'Accesorios'];

  const productosFiltrados = productos.filter(p => {
    const coincideCategoria = filtroCategoria === 'Todas' || p.categoria === filtroCategoria;
    const coincideBusqueda = p.nombre.toLowerCase().includes(busqueda.toLowerCase());
    return coincideCategoria && coincideBusqueda;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm p-8 mb-10 border border-gray-100">
            <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-6">
                <div>
                <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Tienda <span className="text-indigo-600">TecnoFix</span></h2>
                <p className="text-gray-500 mt-2">Hardware seleccionado por expertos.</p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                <div className="relative group">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-500 transition-colors" size={20} />
                    <input 
                    type="text" 
                    placeholder="Buscar hardware..." 
                    className="pl-12 pr-4 py-3 bg-gray-50 border-gray-200 border rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white focus:outline-none w-full transition-all"
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    />
                </div>
                
                <div className="relative">
                    <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <select 
                    className="pl-12 pr-10 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none appearance-none w-full font-medium text-gray-700 cursor-pointer"
                    value={filtroCategoria}
                    onChange={(e) => setFiltroCategoria(e.target.value)}
                    >
                    {categorias.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                    </select>
                </div>
                </div>
            </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {productosFiltrados.length > 0 ? (
            productosFiltrados.map((producto) => (
                <div key={producto.id} className="bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden group flex flex-col h-full">
                <div className="relative h-64 overflow-hidden bg-gray-200">
                    <img 
                    src={producto.imagen} 
                    alt={producto.nombre} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
                    <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 text-xs font-bold rounded-lg text-indigo-700 shadow-sm uppercase tracking-wide flex items-center gap-1">
                        <Tag size={12} /> {producto.categoria}
                    </span>
                </div>
                
                <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight group-hover:text-indigo-600 transition-colors">{producto.nombre}</h3>
                        <p className="text-gray-500 text-sm mb-6 leading-relaxed">{producto.descripcion}</p>
                    </div>
                    
                    <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                        <div className="flex flex-col">
                            <span className="text-xs text-gray-400 font-medium uppercase">Precio</span>
                            <span className="text-2xl font-bold text-gray-900">Bs. {producto.precio}</span>
                        </div>
                        <button className="bg-gray-900 hover:bg-indigo-600 text-white p-3 rounded-xl transition-all shadow-lg shadow-gray-200 hover:shadow-indigo-200 active:scale-95 flex items-center gap-2 px-5 text-sm font-bold">
                            <ShoppingCart size={18} />
                            Agregar
                        </button>
                    </div>
                </div>
                </div>
            ))
            ) : (
            <div className="col-span-full text-center py-20">
                <div className="inline-block p-6 rounded-full bg-gray-100 mb-4">
                    <Search className="text-gray-400" size={48} />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">No encontramos resultados</h3>
                <p className="text-gray-500">Intenta con otros términos de búsqueda.</p>
                <button 
                onClick={() => { setBusqueda(''); setFiltroCategoria('Todas'); }}
                className="mt-6 text-indigo-600 font-bold hover:text-indigo-800 underline"
                >
                Ver todo el catálogo
                </button>
            </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default Catalogo;