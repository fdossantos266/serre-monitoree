import { Link, useLocation } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import { getEnvironnementActuel, ENVIRONNEMENTS } from '../config/environnements';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const location = useLocation();
  const { isAdmin } = useUser();
  const envActuel = getEnvironnementActuel();
  const envConfig = ENVIRONNEMENTS[envActuel];

  const menuItems = [
    { path: '/',           label: 'Dashboard',      icon: '🏠', roles: ['user', 'admin'] },
    { path: '/serres',     label: 'Serres',          icon: '🏭', roles: ['user', 'admin'] },
    { path: '/alertes',    label: 'Alertes',         icon: '🔔', roles: ['user', 'admin'] },
    { path: '/stats',      label: 'Statistiques',    icon: '📊', roles: ['user', 'admin'] },
    { path: '/admin',      label: 'Administration',  icon: '🛠️', roles: ['admin'] },
    { path: '/parametres', label: 'Paramètres',      icon: '⚙️', roles: ['user', 'admin'] },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Overlay sombre */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed top-0 left-0 h-full w-64 bg-white shadow-2xl z-50
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Header */}
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-800">Menu</h2>
          <button onClick={onClose} className="text-2xl text-gray-600 hover:text-gray-800">
            ✕
          </button>
        </div>

        {/* Badge environnement actif */}
        <Link
          to="/parametres"
          onClick={onClose}
          className="mx-4 mt-4 mb-1 flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-50 border border-gray-200 hover:border-green-400 transition"
        >
          <span className="text-lg">{envConfig.icone}</span>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-gray-700 truncate">{envConfig.nom}</p>
            <p className="text-xs text-gray-400 truncate">{envConfig.url}</p>
          </div>
          <span className={`w-2 h-2 rounded-full shrink-0 ${
            envActuel === 'raspberry' ? 'bg-green-500 animate-pulse' : 'bg-blue-400'
          }`} />
        </Link>

        {/* Navigation */}
        <nav className="p-4">
          <ul className="space-y-2">
            {menuItems
              .filter(item => item.roles.includes(isAdmin ? 'admin' : 'user'))
              .map(item => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={onClose}
                    className={`
                      flex items-center gap-3 px-4 py-3 rounded-lg
                      transition-colors duration-200
                      ${isActive(item.path)
                        ? 'bg-green-600 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                      }
                    `}
                  >
                    <span className="text-xl">{item.icon}</span>
                    <span className="font-medium">{item.label}</span>
                  </Link>
                </li>
              ))}
          </ul>
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
          <div className="text-xs text-gray-500 text-center">
            <p>Serre Monitorée v1.0</p>
            <p className="mt-1">BTS CIEL - Projet E6.2</p>
          </div>
        </div>
      </div>
    </>
  );
}
