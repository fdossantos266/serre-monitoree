import { useState, useEffect, useCallback, ReactNode } from 'react';
import { useUser } from '../contexts/UserContext';
import Sidebar from './Sidebar';
import { getAllAlerts } from '../services/api';
import type { Alert } from '../types';

interface LayoutProps {
  children: ReactNode;
}

// Popup pour une seule alerte
function AlertPopup({ alert, onClose }: { alert: Alert; onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 6000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const isCritical = alert.severity === 'critical';

  return (
    <div
      className={`flex items-start gap-3 p-4 rounded-xl shadow-lg border max-w-sm w-full animate-slide-in
        ${isCritical
          ? 'bg-red-50 border-red-300 text-red-800'
          : 'bg-yellow-50 border-yellow-300 text-yellow-800'
        }`}
    >
      <span className="text-xl shrink-0">{isCritical ? '🔴' : '⚠️'}</span>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-sm">{isCritical ? 'Alerte Critique' : 'Avertissement'}</p>
        <p className="text-xs mt-0.5 break-words">{alert.message}</p>
        <p className="text-xs opacity-60 mt-1">{alert.sensor_id}</p>
      </div>
      <button
        onClick={onClose}
        className="shrink-0 text-lg opacity-50 hover:opacity-100 transition"
      >
        ×
      </button>
    </div>
  );
}

export default function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { role, toggleRole, isAdmin } = useUser();
  const [popups, setPopups] = useState<Alert[]>([]);
  const [nbAlertes, setNbAlertes] = useState(0);
  const [derniersIds, setDerniersIds] = useState<Set<number>>(new Set());

  const verifierNouvellesAlertes = useCallback(async () => {
    try {
      const alertes = await getAllAlerts(false); // non acquittées
      setNbAlertes(alertes.length);

      // Détecter les nouvelles alertes (ids inconnus)
      const nouvelles = alertes.filter(a => !derniersIds.has(a.id));

      if (nouvelles.length > 0) {
        // Afficher max 3 popups à la fois
        setPopups(prev => [...nouvelles.slice(0, 3), ...prev].slice(0, 3));
        setDerniersIds(new Set(alertes.map(a => a.id)));
      }
    } catch (err) {
      // Silencieux pour ne pas spammer la console
    }
  }, [derniersIds]);

  useEffect(() => {
    verifierNouvellesAlertes();
    const interval = setInterval(verifierNouvellesAlertes, 20000); // toutes les 20s
    return () => clearInterval(interval);
  }, [verifierNouvellesAlertes]);

  const fermerPopup = (id: number) => {
    setPopups(prev => prev.filter(a => a.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-green-600 text-white shadow-lg sticky top-0 z-30">
        <div className="px-4 py-4 flex items-center justify-between">
          {/* Bouton Menu + Logo */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="text-2xl hover:bg-green-700 p-2 rounded-lg transition"
            >
              ☰
            </button>
            <h1 className="text-xl font-bold flex items-center gap-2">
              🌱 <span className="hidden sm:inline">Serre Monitorée</span>
            </h1>
          </div>

          {/* Cloche + User */}
          <div className="flex items-center gap-3">
            {/* Cloche avec badge */}
            <a href="/alertes" className="relative p-2 hover:bg-green-700 rounded-lg transition">
              <span className="text-xl">🔔</span>
              {nbAlertes > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
                  {nbAlertes > 99 ? '99+' : nbAlertes}
                </span>
              )}
            </a>

            <button
              onClick={toggleRole}
              className={`
                px-3 py-1 rounded-full text-sm font-medium
                transition-colors duration-200
                ${isAdmin
                  ? 'bg-amber-500 hover:bg-amber-600'
                  : 'bg-green-700 hover:bg-green-800'
                }
              `}
            >
              {isAdmin ? '👤 Admin' : '👤 User'}
            </button>
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Contenu principal */}
      <main className="container mx-auto p-4 md:p-6">
        {children}
      </main>

      {/* Popups de notification — coin bas droite */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 items-end">
        {popups.map(alerte => (
          <AlertPopup
            key={alerte.id}
            alert={alerte}
            onClose={() => fermerPopup(alerte.id)}
          />
        ))}
      </div>

      {/* Animation slide-in pour les popups */}
      <style>{`
        @keyframes slide-in {
          from { opacity: 0; transform: translateX(100%); }
          to   { opacity: 1; transform: translateX(0); }
        }
        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
