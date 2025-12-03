import React from 'react';
import { Facebook, MapPin, Phone, Mail } from 'lucide-react';

const PiePagina: React.FC = () => {
  return (
    <footer className="bg-[#0a0a0a] text-white pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
                <div className="bg-indigo-600 p-1.5 rounded-lg overflow-hidden">
                    <img 
                      src="/imagenes/icono.jpg" 
                      alt="TecnoFix Logo" 
                      className="w-7 h-7 object-cover"
                    />
                </div>
                <span className="text-xl font-bold tracking-tight">TecnoFix</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Venta de computadoras y servicio técnico especializado, con la dedicación y compromiso de un emprendimiento personal. Tecnología a tu alcance con atención personalizada.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Servicios</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="hover:text-indigo-400 transition-colors cursor-pointer">Diagnóstico Avanzado</li>
              <li className="hover:text-indigo-400 transition-colors cursor-pointer">Mantenimiento Gamer</li>
              <li className="hover:text-indigo-400 transition-colors cursor-pointer">Recuperación de Datos</li>
              <li className="hover:text-indigo-400 transition-colors cursor-pointer">Armado de PCs</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Contacto</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-indigo-500 shrink-0 mt-0.5" /> 
                <span>Calle Oruro #1234<br/>Potosí, Bolivia</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-indigo-500 shrink-0" /> +591 69614989
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-indigo-500 shrink-0" /> tecnofixpotosi@gmail.com
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Síguenos</h4>
            <div className="flex space-x-4">
              <a 
                href="https://www.facebook.com/profile.php?id=61583542787561" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-all text-white"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} TecnoFix Bolivia. Todos los derechos reservados.</p>
          <div className="flex gap-6">
              <span className="hover:text-white cursor-pointer">Términos</span>
              <span className="hover:text-white cursor-pointer">Privacidad</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default PiePagina;