import { useAuth } from '../context/AuthContext';

const ProfilePage = () => {
  const { user } = useAuth();

  return (
    <section className="rounded-xl bg-white p-6 shadow">
      <h1 className="mb-4 text-2xl font-bold">Perfil</h1>
      <p><strong>Nombre:</strong> {user?.name}</p>
      <p><strong>Correo:</strong> {user?.email}</p>
      <p className="mt-2 text-sm text-slate-600">Desde aquí puedes validar la sesión y luego usar el botón "Cerrar sesión" en la barra superior.</p>
    </section>
  );
};

export default ProfilePage;
