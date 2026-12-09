import { useEffect, useState } from 'react';
import api from '../services/api';
import { getApiErrorMessage } from '../hooks/useApiErrorHandler';

type Summary = {
  totalDisenos: number;
  disenosActivos: number;
  totalPedidos: number;
  pedidosPendientes: number;
};

const DashboardPage = () => {
  const [data, setData] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await api.get<Summary>('/dashboard/summary');
        setData(res.data);
      } catch (err) {
        setError(getApiErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <p>Cargando resumen...</p>;
  if (error) return <p className="rounded bg-rose-100 p-3 text-rose-700">{error}</p>;

  const cards = [
    { title: 'Total diseños', value: data?.totalDisenos ?? 0 },
    { title: 'Diseños activos', value: data?.disenosActivos ?? 0 },
    { title: 'Total pedidos', value: data?.totalPedidos ?? 0 },
    { title: 'Pedidos pendientes', value: data?.pedidosPendientes ?? 0 }
  ];

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <article key={card.title} className="rounded-xl bg-white p-4 shadow">
            <p className="text-sm text-slate-500">{card.title}</p>
            <p className="text-3xl font-bold text-slate-900">{card.value}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default DashboardPage;
