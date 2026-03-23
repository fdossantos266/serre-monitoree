import { useUser } from '../contexts/UserContext';

export default function Admin() {
  const { isAdmin } = useUser();

  if (!isAdmin) {
    return (
      <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded">
        <h2 className="text-red-700 font-bold text-xl">⛔ Accès refusé</h2>
        <p className="text-red-600 mt-2">Cette page est réservée aux administrateurs.</p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">⚙️ Administration</h1>
      <p className="text-gray-600">Panneau d'administration à venir...</p>
    </div>
  );
}
