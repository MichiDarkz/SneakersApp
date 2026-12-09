import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import api from '../services/api';
import type { Design, Order } from '../types';
import { getApiErrorMessage } from '../hooks/useApiErrorHandler';

type FormState = {
  cliente: string;
  designId: number;
  talla: number;
  fecha: string;
  estado: 'PENDIENTE' | 'EN_PRODUCCION' | 'COMPLETADO' | 'CANCELADO';
  observacion: string;
};

const initialForm: FormState = {
  cliente: '',
  designId: 0,
  talla: 40,
  fecha: '',
  estado: 'PENDIENTE',
  observacion: ''
};

const OrdersPage = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [designs, setDesigns] = useState<Design[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState<FormState>(initialForm);
  const [editingId, setEditingId] = useState<number | null>(null);

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const [ordersRes, designsRes] = await Promise.all([api.get<Order[]>('/orders'), api.get<Design[]>('/designs')]);
      setOrders(ordersRes.data);
      setDesigns(designsRes.data.filter((d) => d.estado === 'ACTIVO'));
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setError('');

    const payload = {
      ...form,
      fecha: new Date(form.fecha).toISOString(),
      observacion: form.observacion || null
    };

    try {
      if (editingId) {
        await api.put(`/orders/${editingId}`, payload);
      } else {
        await api.post('/orders', payload);
      }
      setForm(initialForm);
      setEditingId(null);
      await loadData();
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (order: Order) => {
    setEditingId(order.id);
    setForm({
      cliente: order.cliente,
      designId: order.designId,
      talla: order.talla,
      fecha: order.fecha.slice(0, 16),
      estado: order.estado,
      observacion: order.observacion ?? ''
    });
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('¿Seguro que deseas eliminar este pedido?')) return;
    try {
      await api.delete(`/orders/${id}`);
      await loadData();
    } catch (err) {
      setError(getApiErrorMessage(err));
    }
  };

  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-bold">Gestión de Pedidos</h1>

      <form onSubmit={handleSubmit} className="grid gap-3 rounded-xl bg-white p-4 shadow md:grid-cols-2">
        <input value={form.cliente} onChange={(e) => setForm({ ...form, cliente: e.target.value })} placeholder="Cliente" required />
        <select
          value={form.designId}
          onChange={(e) => setForm({ ...form, designId: Number(e.target.value) })}
          required
        >
          <option value={0}>Seleccione un diseño activo</option>
          {designs.map((design) => (
            <option key={design.id} value={design.id}>
              {design.nombre} ({design.estilo})
            </option>
          ))}
        </select>
        <input value={form.talla} onChange={(e) => setForm({ ...form, talla: Number(e.target.value) })} type="number" min={35} max={44} required />
        <input
          value={form.fecha}
          onChange={(e) => setForm({ ...form, fecha: e.target.value })}
          type="datetime-local"
          required
        />
        <select value={form.estado} onChange={(e) => setForm({ ...form, estado: e.target.value as FormState['estado'] })}>
          <option value="PENDIENTE">PENDIENTE</option>
          <option value="EN_PRODUCCION">EN_PRODUCCION</option>
          <option value="COMPLETADO">COMPLETADO</option>
          <option value="CANCELADO">CANCELADO</option>
        </select>
        <input
          value={form.observacion}
          onChange={(e) => setForm({ ...form, observacion: e.target.value })}
          placeholder="Observación (opcional)"
        />
        <div className="flex gap-2">
          <button className="bg-slate-900 px-4 text-white hover:bg-slate-800" disabled={saving}>
            {saving ? 'Guardando...' : editingId ? 'Actualizar' : 'Crear'}
          </button>
          {editingId && (
            <button
              type="button"
              className="bg-slate-300 px-4 hover:bg-slate-400"
              onClick={() => {
                setEditingId(null);
                setForm(initialForm);
              }}
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      {error && <p className="rounded bg-rose-100 p-3 text-rose-700">{error}</p>}

      {loading ? (
        <p>Cargando pedidos...</p>
      ) : (
        <div className="overflow-x-auto rounded-xl bg-white shadow">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-200 text-left">
              <tr>
                <th className="px-3 py-2">Cliente</th>
                <th className="px-3 py-2">Diseño</th>
                <th className="px-3 py-2">Talla</th>
                <th className="px-3 py-2">Fecha</th>
                <th className="px-3 py-2">Estado</th>
                <th className="px-3 py-2">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-t">
                  <td className="px-3 py-2">{order.cliente}</td>
                  <td className="px-3 py-2">{order.design?.nombre ?? order.designId}</td>
                  <td className="px-3 py-2">{order.talla}</td>
                  <td className="px-3 py-2">{new Date(order.fecha).toLocaleString('es-CO')}</td>
                  <td className="px-3 py-2">{order.estado}</td>
                  <td className="px-3 py-2">
                    <div className="flex gap-2">
                      <button className="bg-indigo-600 px-2 py-1 text-white hover:bg-indigo-700" onClick={() => handleEdit(order)}>
                        Editar
                      </button>
                      <button className="bg-rose-600 px-2 py-1 text-white hover:bg-rose-700" onClick={() => handleDelete(order.id)}>
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default OrdersPage;
