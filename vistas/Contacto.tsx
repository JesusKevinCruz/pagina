import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Lock } from 'lucide-react';
import { usarContexto } from '../contexto/ContextoGlobal';

const Contacto: React.FC = () => {
  const { setUsuarioAdmin, usuarioAdmin } = usarContexto();
  const [activeTab, setActiveTab] = useState<'contacto' | 'login'>('contacto');
  
  const [formContacto, setFormContacto] = useState({ nombre: '', email: '', mensaje: '' });
  const [formLogin, setFormLogin] = useState({ user: '', pass: '' });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Gracias ${formContacto.nombre}, hemos recibido tu mensaje.`);
    setFormContacto({ nombre: '', email: '', mensaje: '' });
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(formLogin.user === 'admin' && formLogin.pass === 'admin') {
        setUsuarioAdmin(true);
        alert('Bienvenido a TecnoFix Admin');
    } else {
        alert('Credenciales incorrectas (Prueba: admin / admin)');
    }
  };

  const handleLogout = () => {
      setUsuarioAdmin(false);
  }

  return (
    <div className="min-h-[calc(100vh-80px)] bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl w-full bg-white rounded-3xl shadow-2xl flex flex-col md:flex-row overflow-hidden border border-gray-100">
        
        {/* Left Side: Info (Dark Gradient) */}
        <div className="md:w-5/12 bg-gradient-to-br from-slate-900 to-indigo-900 p-10 md:p-12 text-white flex flex-col justify-between relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/10 rounded-full -ml-10 -mb-10 blur-xl"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-6 tracking-tight">Estamos para ayudarte</h2>
            <p className="text-indigo-200 mb-10 text-sm leading-relaxed">
                Visita nuestro taller o escríbenos. En TecnoFix cada consulta es atendida por un técnico certificado.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/10 border border-white/20 rounded-xl flex items-center justify-center shrink-0">
                  <Phone size={20} className="text-indigo-300" />
                </div>
                <div>
                  <p className="text-xs text-indigo-300 uppercase font-semibold tracking-wider">Teléfono</p>
                  <p className="font-medium mt-1">+591 69614989</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/10 border border-white/20 rounded-xl flex items-center justify-center shrink-0">
                  <Mail size={20} className="text-indigo-300" />
                </div>
                <div>
                  <p className="text-xs text-indigo-300 uppercase font-semibold tracking-wider">Email</p>
                  <p className="font-medium mt-1">soporte@tecnofix.bo</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/10 border border-white/20 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin size={20} className="text-indigo-300" />
                </div>
                <div>
                  <p className="text-xs text-indigo-300 uppercase font-semibold tracking-wider">Taller Central</p>
                  <p className="font-medium mt-1">Calle Oruro #1234<br/>Potosí, Bolivia</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Forms */}
        <div className="md:w-7/12 p-8 md:p-12 bg-white">
            <div className="flex gap-6 border-b border-gray-100 mb-8">
                <button 
                    className={`pb-3 font-semibold text-sm transition-all relative ${activeTab === 'contacto' ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-600'}`}
                    onClick={() => setActiveTab('contacto')}
                >
                    Contacto / Citas
                    {activeTab === 'contacto' && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600 rounded-full"></span>}
                </button>
                <button 
                    className={`pb-3 font-semibold text-sm transition-all relative ${activeTab === 'login' ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-600'}`}
                    onClick={() => setActiveTab('login')}
                >
                    Portal Clientes
                    {activeTab === 'login' && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600 rounded-full"></span>}
                </button>
            </div>

            {activeTab === 'contacto' ? (
                <form onSubmit={handleContactSubmit} className="space-y-5 animate-fade-in">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Nombre Completo</label>
                        <input required type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white focus:outline-none transition-all" value={formContacto.nombre} onChange={e => setFormContacto({...formContacto, nombre: e.target.value})} placeholder="Ej: Juan Pérez" />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Correo Electrónico</label>
                        <input required type="email" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white focus:outline-none transition-all" value={formContacto.email} onChange={e => setFormContacto({...formContacto, email: e.target.value})} placeholder="juan@correo.com" />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Mensaje o Detalle del Problema</label>
                        <textarea required rows={4} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white focus:outline-none transition-all" value={formContacto.mensaje} onChange={e => setFormContacto({...formContacto, mensaje: e.target.value})} placeholder="Describe qué necesita tu equipo..."></textarea>
                    </div>
                    <button type="submit" className="w-full bg-indigo-600 text-white py-3.5 rounded-xl hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 font-bold shadow-lg shadow-indigo-200 mt-2">
                        <Send size={18} /> Enviar Solicitud
                    </button>
                </form>
            ) : (
                <div className="flex flex-col h-full justify-center animate-fade-in">
                    {usuarioAdmin ? (
                         <div className="text-center py-10 bg-green-50 rounded-2xl border border-green-100">
                             <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                                <Lock size={24} />
                             </div>
                             <h3 className="text-xl font-bold text-green-800 mb-2">Administrador Activo</h3>
                             <p className="text-green-600 mb-6 px-4">Tienes acceso completo al panel de control.</p>
                             <button onClick={handleLogout} className="text-red-600 font-semibold hover:text-red-800 underline">Cerrar Sesión</button>
                         </div>
                    ) : (
                        <form onSubmit={handleLoginSubmit} className="space-y-5">
                            <div className="text-center mb-6">
                                <h3 className="text-2xl font-bold text-gray-800">Bienvenido</h3>
                                <p className="text-gray-500">Ingresa tus credenciales para continuar</p>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Usuario</label>
                                <input required type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white focus:outline-none transition-all" value={formLogin.user} onChange={e => setFormLogin({...formLogin, user: e.target.value})} />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Contraseña</label>
                                <input required type="password" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white focus:outline-none transition-all" value={formLogin.pass} onChange={e => setFormLogin({...formLogin, pass: e.target.value})} />
                            </div>
                            <button type="submit" className="w-full bg-gray-900 text-white py-3.5 rounded-xl hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 font-bold shadow-lg mt-2">
                                <Lock size={18} /> Iniciar Sesión
                            </button>
                            
                        </form>
                    )}
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default Contacto;