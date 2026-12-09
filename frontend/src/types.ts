export type User = {
  id: string;
  name: string;
  email: string;
};

export type Design = {
  id: number;
  nombre: string;
  estilo: string;
  colores: string;
  precioBase: number;
  estado: 'ACTIVO' | 'INACTIVO';
  createdAt: string;
  updatedAt: string;
  _count?: { pedidos: number };
};

export type Order = {
  id: number;
  cliente: string;
  designId: number;
  talla: number;
  fecha: string;
  estado: 'PENDIENTE' | 'EN_PRODUCCION' | 'COMPLETADO' | 'CANCELADO';
  observacion?: string | null;
  createdAt: string;
  updatedAt: string;
  design?: Design;
};
