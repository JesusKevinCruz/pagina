import React, { useState } from 'react';
import { Trash2, Plus, Package, Users, Activity, DollarSign } from 'lucide-react';
import { usarContexto } from '../contexto/ContextoGlobal';
import { Producto } from '../tipos';

const Admin: React.FC = () => {
  const { productos, eliminarProducto, agregarProducto, usuarioAdmin, citas } = usarContexto();
  const [nuevoProd, setNuevoProd] = useState<Partial<Producto>>({ 
      categoria: 'Computadoras', 
      imagen: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80' 
  });

  if (!usuarioAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-10 rounded-2xl shadow-xl text-center max-w-md">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-500">
            <Lock size={32} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Acceso Restringido</h2>
          <p className="text-gray-500 mb-6">Esta zona es exclusiva para el personal administrativo de TecnoFix.</p>
          <button className="text-indigo-600 font-semibold hover:underline">Volver al Inicio</button>
        </div>
      </div>
    );
  }

  const manejarAgregar = (e: React.FormEvent) => {
    e.preventDefault();
    if(nuevoProd.nombre && nuevoProd.precio && nuevoProd.descripcion) {
        agregarProducto({
            id: Date.now().toString(),
            nombre: nuevoProd.nombre,
            categoria: nuevoProd.categoria as any,
            precio: Number(nuevoProd.precio),
            descripcion: nuevoProd.descripcion,
            imagen: nuevoProd.imagen || 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80'
        });
        setNuevoProd({ categoria: 'Computadoras', imagen: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80', nombre: '', precio: 0, descripcion: '' });
        alert("Producto agregado correctamente al catálogo.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-10">
            <h1 className="text-3xl font-bold text-gray-900">Dashboard TecnoFix</h1>
            <span className="px-4 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium border border-green-200">Sistema en línea</span>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-5 relative overflow-hidden group">
                <div className="absolute right-0 top-0 w-20 h-20 bg-indigo-50 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
                <div className="bg-indigo-600 p-4 rounded-xl text-white shadow-lg shadow-indigo-200 relative z-10"><Package size={24} /></div>
                <div>
                    <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Inventario</p>
                    <p className="text-3xl font-bold text-gray-900">{productos.length}</p>
                </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-5 relative overflow-hidden group">
                <div className="absolute right-0 top-0 w-20 h-20 bg-emerald-50 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
                <div className="bg-emerald-500 p-4 rounded-xl text-white shadow-lg shadow-emerald-200 relative z-10"><Activity size={24} /></div>
                <div>
                    <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Servicios Activos</p>
                    <p className="text-3xl font-bold text-gray-900">4</p>
                </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-5 relative overflow-hidden group">
                <div className="absolute right-0 top-0 w-20 h-20 bg-purple-50 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
                <div className="bg-purple-600 p-4 rounded-xl text-white shadow-lg shadow-purple-200 relative z-10"><Users size={24} /></div>
                <div>
                    <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Citas Pendientes</p>
                    <p className="text-3xl font-bold text-gray-900">{citas.length}</p>
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* List and Delete Products */}
            <div className="xl:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                <h2 className="text-xl font-bold mb-6 text-gray-900">Gestión de Inventario</h2>
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead>
                            <tr className="border-b border-gray-100">
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Producto</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Categoría</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Precio (Bs)</th>
                                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">Acción</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {productos.map(p => (
                                <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-800">{p.nombre}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        <span className="px-2 py-1 bg-gray-100 rounded-md text-xs">{p.categoria}</span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800 font-medium">Bs. {p.precio}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button onClick={() => eliminarProducto(p.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                                            <Trash2 size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add Product Form */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 h-fit">
                <h2 className="text-xl font-bold mb-6 text-gray-900">Nuevo Producto</h2>
                <form onSubmit={manejarAgregar} className="space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
                        <input required type="text" className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all" value={nuevoProd.nombre || ''} onChange={e => setNuevoProd({...nuevoProd, nombre: e.target.value})} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Categoría</label>
                        <select className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-white transition-all" value={nuevoProd.categoria} onChange={e => setNuevoProd({...nuevoProd, categoria: e.target.value as any})}>
                            <option value="Computadoras">Computadoras</option>
                            <option value="Componentes">Componentes</option>
                            <option value="Accesorios">Accesorios</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Precio (Bs)</label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-xs">Bs</span>
                            <input required type="number" className="w-full border border-gray-200 rounded-lg pl-8 pr-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all" value={nuevoProd.precio || ''} onChange={e => setNuevoProd({...nuevoProd, precio: Number(e.target.value)})} />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Descripción</label>
                        <textarea required className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all" rows={3} value={nuevoProd.descripcion || ''} onChange={e => setNuevoProd({...nuevoProd, descripcion: e.target.value})}></textarea>
                    </div>
                    <button type="submit" className="w-full flex justify-center items-center gap-2 bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 transition-colors font-bold shadow-md">
                        <Plus size={20} /> Añadir al Catálogo
                    </button>
                </form>
            </div>
        </div>
      </div>
    </div>
  );
};

// Icono auxiliar para el estado de "lock"
const Lock = ({size}: {size: number}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
);

export default Admin;