import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navClass = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2 rounded-md ${isActive ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-200'}`;

const Layout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-white shadow">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <Link to="/" className="text-lg font-bold text-slate-900">
            Sneakers Customizer
          </Link>
          <nav className="flex flex-wrap gap-2 text-sm">
            <NavLink to="/" className={navClass} end>
              Dashboard
            </NavLink>
            <NavLink to="/disenos" className={navClass}>
              Diseños
            </NavLink>
            <NavLink to="/pedidos" className={navClass}>
              Pedidos
            </NavLink>
            <NavLink to="/perfil" className={navClass}>
              Perfil
            </NavLink>
          </nav>
          <button onClick={handleLogout} className="bg-rose-600 px-3 py-2 text-sm font-medium text-white hover:bg-rose-700">
            Cerrar sesión
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        <div className="mb-4 rounded-lg bg-indigo-50 p-3 text-sm text-indigo-700">
          Sesión activa como <strong>{user?.name}</strong> ({user?.email})
        </div>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
