import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import api from '../services/api';
import type { Design } from '../types';
import { getApiErrorMessage } from '../hooks/useApiErrorHandler';

type FormState = {
  nombre: string;
  estilo: string;
  colores: string;
  precioBase: number;
  estado: 'ACTIVO' | 'INACTIVO';
};

const initialForm: FormState = {
  nombre: '',
  estilo: '',
  colores: '',
  precioBase: 0,
  estado: 'ACTIVO'
};

const DesignsPage = () => {
  const [designs, setDesigns] = useState<Design[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState<FormState>(initialForm);
  const [editingId, setEditingId] = useState<number | null>(null);

  const loadDesigns = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get<Design[]>('/designs');
      setDesigns(res.data);
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDesigns();
  }, []);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setError('');

    try {
      if (editingId) {
        await api.put(`/designs/${editingId}`, form);
      } else {
        await api.post('/designs', form);
      }
      setForm(initialForm);
      setEditingId(null);
      await loadDesigns();
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (design: Design) => {
    setEditingId(design.id);
    setForm({
      nombre: design.nombre,
      estilo: design.estilo,
      colores: design.colores,
      precioBase: design.precioBase,
      estado: design.estado
    });
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('¿Seguro que deseas eliminar este diseño?')) return;

    try {
      await api.delete(`/designs/${id}`);
      await loadDesigns();
    } catch (err) {
      setError(getApiErrorMessage(err));
    }
  };

  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-bold">Gestión de Diseños</h1>

      <form onSubmit={handleSubmit} className="grid gap-3 rounded-xl bg-white p-4 shadow md:grid-cols-2">
        <input value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} placeholder="Nombre" required />
        <input value={form.estilo} onChange={(e) => setForm({ ...form, estilo: e.target.value })} placeholder="Estilo" required />
        <input value={form.colores} onChange={(e) => setForm({ ...form, colores: e.target.value })} placeholder="Colores" required />
        <input
          value={form.precioBase}
          onChange={(e) => setForm({ ...form, precioBase: Number(e.target.value) })}
          type="number"
          min={1}
          placeholder="Precio base"
          required
        />
        <select value={form.estado} onChange={(e) => setForm({ ...form, estado: e.target.value as FormState['estado'] })}>
          <option value="ACTIVO">ACTIVO</option>
          <option value="INACTIVO">INACTIVO</option>
        </select>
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
        <p>Cargando diseños...</p>
      ) : (
        <div className="overflow-x-auto rounded-xl bg-white shadow">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-200 text-left">
              <tr>
                <th className="px-3 py-2">Nombre</th>
                <th className="px-3 py-2">Estilo</th>
                <th className="px-3 py-2">Colores</th>
                <th className="px-3 py-2">Precio</th>
                <th className="px-3 py-2">Estado</th>
                <th className="px-3 py-2">Pedidos</th>
                <th className="px-3 py-2">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {designs.map((design) => (
                <tr key={design.id} className="border-t">
                  <td className="px-3 py-2">{design.nombre}</td>
                  <td className="px-3 py-2">{design.estilo}</td>
                  <td className="px-3 py-2">{design.colores}</td>
                  <td className="px-3 py-2">${design.precioBase.toLocaleString('es-CO')}</td>
                  <td className="px-3 py-2">{design.estado}</td>
                  <td className="px-3 py-2">{design._count?.pedidos ?? 0}</td>
                  <td className="px-3 py-2">
                    <div className="flex gap-2">
                      <button className="bg-indigo-600 px-2 py-1 text-white hover:bg-indigo-700" onClick={() => handleEdit(design)}>
                        Editar
                      </button>
                      <button className="bg-rose-600 px-2 py-1 text-white hover:bg-rose-700" onClick={() => handleDelete(design.id)}>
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

export default DesignsPage;
