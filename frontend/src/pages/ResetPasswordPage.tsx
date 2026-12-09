import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { getApiErrorMessage } from '../hooks/useApiErrorHandler';

const ResetPasswordPage = () => {
  const [token, setToken] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    try {
      const res = await api.post('/auth/reset-password', { token, password });
      setMessage(res.data.message);
      setToken('');
      setPassword('');
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4 rounded-xl bg-white p-6 shadow">
        <h1 className="text-2xl font-bold">Restablecer contraseña</h1>
        <input value={token} onChange={(e) => setToken(e.target.value)} placeholder="Token de recuperación" required className="w-full" />
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          placeholder="Nueva contraseña"
          minLength={6}
          required
          className="w-full"
        />
        {error && <p className="rounded bg-rose-100 p-2 text-sm text-rose-700">{error}</p>}
        {message && <p className="rounded bg-emerald-100 p-2 text-sm text-emerald-700">{message}</p>}
        <button disabled={loading} className="w-full bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-70">
          {loading ? 'Restableciendo...' : 'Actualizar contraseña'}
        </button>
        <Link className="text-sm text-indigo-700" to="/login">
          Volver al login
        </Link>
      </form>
    </div>
  );
};

export default ResetPasswordPage;
