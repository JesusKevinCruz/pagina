import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Producto, Servicio, Cita } from '../tipos';
import { productosIniciales, serviciosIniciales, citasIniciales } from '../datos';

interface ContextoProps {
  productos: Producto[];
  servicios: Servicio[];
  citas: Cita[];
  agregarProducto: (p: Producto) => void;
  eliminarProducto: (id: string) => void;
  agregarCita: (c: Cita) => void;
  usuarioAdmin: boolean;
  setUsuarioAdmin: (v: boolean) => void;
}

const AppContext = createContext<ContextoProps | undefined>(undefined);

export const ProveedorContexto: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [productos, setProductos] = useState<Producto[]>(productosIniciales);
  const [servicios, setServicios] = useState<Servicio[]>(serviciosIniciales);
  const [citas, setCitas] = useState<Cita[]>(citasIniciales);
  const [usuarioAdmin, setUsuarioAdmin] = useState(false);

  const agregarProducto = (nuevo: Producto) => {
    setProductos([...productos, nuevo]);
  };

  const eliminarProducto = (id: string) => {
    setProductos(productos.filter(p => p.id !== id));
  };

  const agregarCita = (nueva: Cita) => {
    setCitas([...citas, nueva]);
  };

  return (
    <AppContext.Provider value={{
      productos,
      servicios,
      citas,
      agregarProducto,
      eliminarProducto,
      agregarCita,
      usuarioAdmin,
      setUsuarioAdmin
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const usarContexto = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("usarContexto debe usarse dentro de ProveedorContexto");
  return context;
};