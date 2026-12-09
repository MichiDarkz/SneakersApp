import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ForgotPasswordPage = () => {
  const { sendPasswordReset } = useAuth();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    try {
      await sendPasswordReset(email);
      setMessage('Si el correo existe, Supabase enviará un enlace para restablecer la contraseña.');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'No se pudo solicitar la recuperación en Supabase.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4 rounded-xl bg-white p-6 shadow">
        <h1 className="text-2xl font-bold">Recuperar contraseña</h1>
        <p className="text-sm text-slate-600">Supabase enviará el enlace de recuperación al correo registrado.</p>
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Correo" required className="w-full" />
        {error && <p className="rounded bg-rose-100 p-2 text-sm text-rose-700">{error}</p>}
        {message && <p className="rounded bg-emerald-100 p-2 text-sm text-emerald-700">{message}</p>}
        <button disabled={loading} className="w-full bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-70">
          {loading ? 'Enviando...' : 'Solicitar recuperación'}
        </button>
        <div className="flex justify-between text-sm">
          <Link className="text-indigo-700" to="/login">
            Volver al login
          </Link>
          <Link className="text-indigo-700" to="/restablecer">
            Ya abrí el enlace de correo
          </Link>
        </div>
      </form>
    </div>
  );
};

export default ForgotPasswordPage;
