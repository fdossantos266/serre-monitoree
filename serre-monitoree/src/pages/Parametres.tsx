import { useState, useEffect } from 'react';
import {
  ENVIRONNEMENTS,
  getEnvironnementActuel,
  setEnvironnement,
  type Environnement,
} from '../config/environnements';
import { getHealth } from '../services/api';

type StatutConnexion = 'idle' | 'test' | 'ok' | 'erreur';

export default function Parametres() {
  const [envActuel, setEnvActuel] = useState<Environnement>(getEnvironnementActuel());
  const [statuts, setStatuts] = useState<Record<Environnement, StatutConnexion>>({
    demo: 'idle',
    raspberry: 'idle',
  });
  const [changed, setChanged] = useState(false);

  // Teste la connexion d'un environnement
  const testerConnexion = async (env: Environnement) => {
    setStatuts(prev => ({ ...prev, [env]: 'test' }));
    // Sauvegarde temporaire pour faire l'appel
    const ancien = getEnvironnementActuel();
    setEnvironnement(env);
    try {
      await getHealth();
      setStatuts(prev => ({ ...prev, [env]: 'ok' }));
    } catch {
      setStatuts(prev => ({ ...prev, [env]: 'erreur' }));
    } finally {
      // Remet l'ancien si c'était juste un test
      setEnvironnement(ancien);
    }
  };

  const handleSwitch = (env: Environnement) => {
    setEnvironnement(env);
    setEnvActuel(env);
    setChanged(true);
    setTimeout(() => setChanged(false), 3000);
  };

  const statutIcon = (statut: StatutConnexion) => {
    if (statut === 'test') return <span className="animate-spin inline-block">⏳</span>;
    if (statut === 'ok')   return <span className="text-green-600">✅ Connecté</span>;
    if (statut === 'erreur') return <span className="text-red-600">❌ Inaccessible</span>;
    return <span className="text-gray-400">—</span>;
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">⚙️ Paramètres</h1>
      <p className="text-gray-500 mb-8">Configuration de la connexion au backend</p>

      {/* Notification de changement */}
      {changed && (
        <div className="mb-6 bg-green-50 border border-green-300 text-green-700 px-4 py-3 rounded-xl flex items-center gap-2 animate-pulse">
          ✅ Environnement mis à jour — les données vont se recharger automatiquement
        </div>
      )}

      {/* Cartes environnements */}
      <div className="flex flex-col gap-4 mb-8">
        {(Object.entries(ENVIRONNEMENTS) as [Environnement, typeof ENVIRONNEMENTS.demo][]).map(
          ([key, config]) => {
            const actif = envActuel === key;
            return (
              <div
                key={key}
                className={`bg-white rounded-2xl shadow-sm border-2 p-6 transition-all
                  ${actif ? 'border-green-500 shadow-md' : 'border-gray-200 hover:border-gray-300'}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <span className="text-4xl">{config.icone}</span>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-lg font-bold text-gray-800">{config.nom}</h2>
                        {actif && (
                          <span className="text-xs bg-green-100 text-green-700 font-semibold px-2 py-0.5 rounded-full">
                            Actif
                          </span>
                        )}
                      </div>
                      <p className="text-gray-500 text-sm">{config.description}</p>
                      <p className="text-xs font-mono text-gray-400 mt-1">{config.url}</p>
                      <div className="text-sm mt-2">
                        {statutIcon(statuts[key])}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 shrink-0">
                    {/* Bouton tester */}
                    <button
                      onClick={() => testerConnexion(key)}
                      disabled={statuts[key] === 'test'}
                      className="text-sm px-3 py-1.5 rounded-lg border border-gray-300 hover:bg-gray-50 text-gray-600 transition disabled:opacity-50"
                    >
                      🔍 Tester
                    </button>

                    {/* Bouton activer */}
                    {!actif && (
                      <button
                        onClick={() => handleSwitch(key)}
                        className="text-sm px-3 py-1.5 rounded-lg bg-green-600 hover:bg-green-700 text-white font-medium transition"
                      >
                        Activer
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          }
        )}
      </div>

      {/* Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-700">
        <p className="font-semibold mb-1">ℹ️ Comment ça marche ?</p>
        <p>Le choix est sauvegardé dans ton navigateur. Toutes les pages (Dashboard, Alertes, Stats...) utilisent automatiquement la source sélectionnée. Pas besoin de recharger la page.</p>
      </div>
    </div>
  );
}
