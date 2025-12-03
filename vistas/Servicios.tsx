import React from 'react';
import { Wrench, Cpu, Download, Zap, Calendar, CheckCircle2 } from 'lucide-react';
import { usarContexto } from '../contexto/ContextoGlobal';
import { PaginaActual } from '../tipos';

interface Props {
  irA: (p: PaginaActual) => void;
}

const Servicios: React.FC<Props> = ({ irA }) => {
  const { servicios } = usarContexto();

  const getIcono = (nombreIcono: string) => {
    switch (nombreIcono) {
      case 'wrench': return <Wrench className="w-6 h-6 text-white" />;
      case 'cpu': return <Cpu className="w-6 h-6 text-white" />;
      case 'download': return <Download className="w-6 h-6 text-white" />;
      case 'zap': return <Zap className="w-6 h-6 text-white" />;
      default: return <Wrench className="w-6 h-6 text-white" />;
    }
  };

  const getGradient = (index: number) => {
      const gradients = [
          'from-blue-500 to-indigo-600',
          'from-violet-500 to-purple-600',
          'from-emerald-400 to-teal-500',
          'from-orange-400 to-pink-500'
      ];
      return gradients[index % gradients.length];
  }

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-indigo-600 font-bold tracking-wider uppercase text-sm bg-indigo-50 px-3 py-1 rounded-full">Servicio Técnico</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
            Soluciones para tus equipos
          </h2>
          <p className="mt-6 text-xl text-gray-500 leading-relaxed">
            Utilizamos herramientas de precisión y repuestos originales para garantizar la longevidad de tu inversión.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {servicios.map((servicio, idx) => (
            <div key={servicio.id} className="bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 p-8 border border-gray-100 group relative overflow-hidden">
              <div className={`absolute top-0 left-0 w-2 h-full bg-gradient-to-b ${getGradient(idx)}`}></div>
              
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="flex-shrink-0">
                  <div className={`flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br ${getGradient(idx)} shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                    {getIcono(servicio.icono)}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{servicio.titulo}</h3>
                  <p className="text-gray-500 mb-6 leading-relaxed">{servicio.descripcion}</p>
                  
                  <div className="space-y-2 mb-6">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                          <CheckCircle2 size={16} className="text-green-500" /> Diagnóstico inicial incluido
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                          <CheckCircle2 size={16} className="text-green-500" /> Garantía de 90 días
                      </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-gray-100 pt-6">
                    <div>
                      <p className="text-xs text-gray-400 font-semibold uppercase">Desde</p>
                      <p className="text-2xl font-bold text-gray-900">Bs. {servicio.precioEstimado}</p>
                    </div>
                    <button 
                      onClick={() => irA('contacto')}
                      className="flex items-center gap-2 bg-gray-900 text-white hover:bg-indigo-600 px-6 py-3 rounded-xl font-bold transition-colors"
                    >
                      <Calendar size={18} /> Agendar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Banner CTA */}
        <div className="mt-24 rounded-3xl p-10 md:p-16 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-900"></div>
          
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-500/20 rounded-full blur-[100px] -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-purple-500/20 rounded-full blur-[80px] -ml-10 -mb-10"></div>

          <div className="relative z-10 max-w-2xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-bold mb-6">¿Necesitas algo específico?</h3>
            <p className="text-indigo-200 mb-8 text-lg">También realizamos armado de PCs a medida, instalación de servidores y redes empresariales.</p>
            <button 
              onClick={() => irA('contacto')}
              className="bg-white text-indigo-900 px-8 py-4 rounded-full font-bold hover:bg-indigo-50 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.2)]"
            >
              Contactar Especialista
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Servicios;