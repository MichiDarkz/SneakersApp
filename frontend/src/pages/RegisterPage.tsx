import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RegisterPage = () => {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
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
      await register(name, email, password);
      setMessage('Registro exitoso. Revisa tu correo para confirmar la cuenta si Supabase lo solicita.');
      setName('');
      setEmail('');
      setPassword('');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'No se pudo registrar el usuario en Supabase.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4 rounded-xl bg-white p-6 shadow">
        <h1 className="text-2xl font-bold">Registro</h1>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nombre completo" required className="w-full" />
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Correo" required className="w-full" />
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          placeholder="Contraseña"
          minLength={6}
          required
          className="w-full"
        />
        {error && <p className="rounded bg-rose-100 p-2 text-sm text-rose-700">{error}</p>}
        {message && <p className="rounded bg-emerald-100 p-2 text-sm text-emerald-700">{message}</p>}
        <button disabled={loading} className="w-full bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-70">
          {loading ? 'Creando cuenta...' : 'Registrarme'}
        </button>
        <Link className="text-sm text-indigo-700" to="/login">
          Ya tengo cuenta
        </Link>
      </form>
    </div>
  );
};

export default RegisterPage;
