import React from 'react';
import { ArrowRight, ShieldCheck, Zap, Repeat } from 'lucide-react';
import { PaginaActual } from '../tipos';

interface Props {
  irA: (p: PaginaActual) => void;
}

const Inicio: React.FC<Props> = ({ irA }) => {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      
      {/* Hero Section: Modern Gradient & Glass */}
      <section className="relative min-h-[85vh] flex items-center bg-[#0a0a0a] text-white overflow-hidden">
        
        {/* Abstract Background Blobs */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-indigo-600/30 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-violet-600/20 rounded-full blur-[100px]"></div>
          <div className="absolute top-[40%] left-[20%] w-[300px] h-[300px] bg-blue-500/20 rounded-full blur-[80px] animate-float"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-sm font-medium text-indigo-300">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              Disponible en Potosí
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight">
              Reparación <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">Inteligente</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-400 max-w-lg leading-relaxed">
              En <b>TecnoFix</b> combinamos experiencia técnica con componentes premium. Recupera la velocidad y potencia de tus equipos hoy mismo.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <button 
                onClick={() => irA('catalogo')}
                className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.3)] flex items-center gap-2"
              >
                Ver Tienda <ArrowRight size={20} />
              </button>
              <button 
                onClick={() => irA('contacto')}
                className="px-8 py-4 bg-transparent border border-white/30 text-white font-medium rounded-full hover:bg-white/10 backdrop-blur-sm transition-all"
              >
                Agendar Cita
              </button>
            </div>
          </div>

          <div className="hidden md:block relative animate-float">
             {/* Floating Glass Card visual representation */}
             <div className="relative w-full aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-3xl opacity-20 transform rotate-6"></div>
                <div className="absolute inset-0 bg-gray-900 rounded-3xl border border-white/10 shadow-2xl overflow-hidden flex items-center justify-center">
                   <img 
                    src="/imagenes/R.jpg" 
                    alt="Tech Interior" 
                    className="w-full h-full object-cover opacity-80"
                   />
                   
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Stats / Benefits Strip */}
      <section className="bg-gray-900 border-y border-white/5 relative z-20">
        <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-2 md:grid-cols-3 gap-8">
            
            <div className="text-center">
                <p className="text-3xl font-bold text-white mb-1">24h</p>
                <p className="text-sm text-gray-400 uppercase tracking-wider">Tiempo de Respuesta</p>
            </div>
            <div className="text-center">
                <p className="text-3xl font-bold text-white mb-1">100%</p>
                <p className="text-sm text-gray-400 uppercase tracking-wider">Garantía</p>
            </div>
            <div className="text-center">
                <p className="text-3xl font-bold text-white mb-1">Bs.</p>
                <p className="text-sm text-gray-400 uppercase tracking-wider">Mejores Precios</p>
            </div>
        </div>
      </section>

      {/* Services Highlight */}
      <section className="py-24 bg-gray-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">Especialistas en Hardware</h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-indigo-500 to-violet-500 mx-auto rounded-full"></div>
            <p className="mt-4 text-gray-500 text-lg">Tu tecnología merece el mejor trato.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group p-8 bg-white rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-indigo-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-150 duration-500"></div>
              <div className="relative">
                <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center mb-6 text-white shadow-lg shadow-indigo-200">
                  <Zap className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-800">Optimización</h3>
                <p className="text-gray-500 leading-relaxed mb-6">¿Tu PC va lenta? La dejamos volando con SSDs de última generación y limpieza profunda de software.</p>
                <button onClick={() => irA('servicios')} className="text-indigo-600 font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">Saber más <ArrowRight size={16} /></button>
              </div>
            </div>

            <div className="group p-8 bg-white rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-violet-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-violet-50 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-150 duration-500"></div>
              <div className="relative">
                <div className="w-14 h-14 bg-violet-600 rounded-2xl flex items-center justify-center mb-6 text-white shadow-lg shadow-violet-200">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-800">Reparación</h3>
                <p className="text-gray-500 leading-relaxed mb-6">Diagnóstico profesional de placas, cambios de pantalla y recuperación de equipos mojados.</p>
                <button onClick={() => irA('servicios')} className="text-violet-600 font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">Saber más <ArrowRight size={16} /></button>
              </div>
            </div>

            <div className="group p-8 bg-white rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-150 duration-500"></div>
              <div className="relative">
                <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mb-6 text-white shadow-lg shadow-blue-200">
                  <Repeat className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-800">Mantenimiento</h3>
                <p className="text-gray-500 leading-relaxed mb-6">Prevención es clave. Cambio de pasta térmica, limpieza de ventiladores y gestión de cables.</p>
                <button onClick={() => irA('servicios')} className="text-blue-600 font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">Saber más <ArrowRight size={16} /></button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Inicio;