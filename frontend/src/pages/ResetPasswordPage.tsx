import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../services/supabase';

const ResetPasswordPage = () => {
  const { resetPassword, session } = useAuth();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const parseHashSession = async () => {
      const hash = window.location.hash;
      if (!hash.includes('access_token=')) return;

      const params = new URLSearchParams(hash.replace(/^#/, ''));
      const accessToken = params.get('access_token');
      const refreshToken = params.get('refresh_token');

      if (accessToken && refreshToken) {
        await supabase.auth.setSession({ access_token: accessToken, refresh_token: refreshToken });
        window.history.replaceState({}, document.title, window.location.pathname);
      }
    };

    parseHashSession();
  }, []);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    try {
      await resetPassword(password);
      setMessage('Contraseña actualizada correctamente. Ahora puedes iniciar sesión.');
      setPassword('');
      setTimeout(() => navigate('/login'), 1200);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'No fue posible actualizar la contraseña en Supabase.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const hasRecoverySession = Boolean(session);

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4 rounded-xl bg-white p-6 shadow">
        <h1 className="text-2xl font-bold">Restablecer contraseña</h1>
        <p className="text-sm text-slate-600">
          {!hasRecoverySession
            ? 'Primero abre el enlace enviado por Supabase a tu correo para habilitar este formulario.'
            : 'Ingresa tu nueva contraseña y confirma el cambio.'}
        </p>

        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          placeholder="Nueva contraseña"
          minLength={6}
          required
          className="w-full"
          disabled={!hasRecoverySession}
        />
        {error && <p className="rounded bg-rose-100 p-2 text-sm text-rose-700">{error}</p>}
        {message && <p className="rounded bg-emerald-100 p-2 text-sm text-emerald-700">{message}</p>}
        <button
          disabled={loading || !hasRecoverySession}
          className="w-full bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-70"
        >
          {loading ? 'Actualizando...' : 'Actualizar contraseña'}
        </button>
        <Link className="text-sm text-indigo-700" to="/login">
          Volver al login
        </Link>
      </form>
    </div>
  );
};

export default ResetPasswordPage;
