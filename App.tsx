import React, { useState } from 'react';
import { ProveedorContexto } from './contexto/ContextoGlobal';
import BarraNavegacion from './componentes/BarraNavegacion';
import PiePagina from './componentes/PiePagina';
import Inicio from './vistas/Inicio';
import Catalogo from './vistas/Catalogo';
import Servicios from './vistas/Servicios';
import Contacto from './vistas/Contacto';
import Admin from './vistas/Admin';
import { PaginaActual } from './tipos';

function App() {
  const [paginaActual, setPaginaActual] = useState<PaginaActual>('inicio');

  const renderizarPagina = () => {
    switch (paginaActual) {
      case 'inicio':
        return <Inicio irA={setPaginaActual} />;
      case 'catalogo':
        return <Catalogo />;
      case 'servicios':
        return <Servicios irA={setPaginaActual} />;
      case 'contacto':
        return <Contacto />;
      case 'admin':
        return <Admin />;
      default:
        return <Inicio irA={setPaginaActual} />;
    }
  };

  return (
    <ProveedorContexto>
      <div className="flex flex-col min-h-screen">
        <BarraNavegacion paginaActual={paginaActual} setPagina={setPaginaActual} />
        <main className="flex-grow animate-fade-in">
          {renderizarPagina()}
        </main>
        <PiePagina />
      </div>
    </ProveedorContexto>
  );
}

export default App;