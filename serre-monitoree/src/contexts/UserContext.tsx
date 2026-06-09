import { createContext, useContext, useState, ReactNode } from 'react';

type UserRole = 'admin' | 'user';

interface UserContextType {
  role: UserRole;
  toggleRole: () => void;
  isAdmin: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

// Mot de passe admin
const ADMIN_PASSWORD = 'serre2026';

export function UserProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<UserRole>('user');
  const [showModal, setShowModal] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const toggleRole = () => {
    if (role === 'admin') {
      // Déconnexion directe
      setRole('user');
    } else {
      // Demande le mot de passe
      setShowModal(true);
      setPassword('');
      setError('');
    }
  };

  const handleSubmit = () => {
    if (password === ADMIN_PASSWORD) {
      setRole('admin');
      setShowModal(false);
      setPassword('');
      setError('');
    } else {
      setError('Mot de passe incorrect');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSubmit();
    if (e.key === 'Escape') {
      setShowModal(false);
      setPassword('');
      setError('');
    }
  };

  return (
    <UserContext.Provider value={{ role, toggleRole, isAdmin: role === 'admin' }}>
      {children}

      {/* Modal mot de passe */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
          <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-sm mx-4">

            {/* Header */}
            <div className="text-center mb-6">
              <span className="text-5xl">🔐</span>
              <h2 className="text-xl font-bold text-gray-800 mt-3">Accès Administrateur</h2>
              <p className="text-sm text-gray-500 mt-1">Entrez le mot de passe pour continuer</p>
            </div>

            {/* Input */}
            <input
              type="password"
              value={password}
              onChange={e => { setPassword(e.target.value); setError(''); }}
              onKeyDown={handleKeyDown}
              placeholder="Mot de passe"
              autoFocus
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-800 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
            />

            {/* Erreur */}
            {error && (
              <p className="text-red-600 text-sm mt-2 text-center font-medium">
                ❌ {error}
              </p>
            )}

            {/* Boutons */}
            <div className="flex gap-3 mt-5">
              <button
                onClick={() => { setShowModal(false); setPassword(''); setError(''); }}
                className="flex-1 py-2.5 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50 transition font-medium"
              >
                Annuler
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 py-2.5 rounded-lg bg-green-600 hover:bg-green-700 text-white transition font-medium"
              >
                Confirmer
              </button>
            </div>
          </div>
        </div>
      )}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used within UserProvider');
  return context;
}
