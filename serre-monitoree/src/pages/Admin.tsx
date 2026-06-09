import { useState } from 'react';
import { useUser } from '../contexts/UserContext';

// ===== TYPES =====
interface Seuil {
  capteur: string;
  icone: string;
  unite: string;
  min: number;
  max: number;
  color: string;
}

interface JournalEntry {
  id: number;
  alerte: string;
  acquittePar: string;
  date: string;
  severite: 'critical' | 'warning';
}

// ===== DONNÉES SIMULÉES =====
const SEUILS_INITIAUX: Seuil[] = [
  { capteur: 'Température',  icone: '🌡️', unite: '°C', min: 15, max: 30, color: 'red' },
  { capteur: 'Humidité Air', icone: '💧', unite: '%',  min: 40, max: 80, color: 'blue' },
  { capteur: 'Humidité Sol', icone: '🌿', unite: '%',  min: 35, max: 65, color: 'green' },
  { capteur: 'Luminosité',   icone: '☀️', unite: 'lux',min: 200,max: 2000,color: 'yellow' },
];

const JOURNAL_INITIAL: JournalEntry[] = [
  { id: 1, alerte: 'Température hors limites: 30.5 (seuil: 15-30)', acquittePar: 'Admin', date: '23/03/2026 22:10', severite: 'critical' },
  { id: 2, alerte: 'Température élevée: 28.8 (seuil: 15-30)',       acquittePar: 'User',  date: '23/03/2026 21:47', severite: 'warning' },
  { id: 3, alerte: 'Humidité sol trop basse: 28% (seuil: 35-65)',   acquittePar: 'Admin', date: '23/03/2026 21:35', severite: 'warning' },
  { id: 4, alerte: 'Température hors limites: 31.9 (seuil: 15-30)', acquittePar: 'Admin', date: '23/03/2026 21:16', severite: 'critical' },
  { id: 5, alerte: 'Luminosité insuffisante: 120 lux (seuil: 200+)', acquittePar: 'User', date: '23/03/2026 20:55', severite: 'warning' },
];

const STATS_SYSTEME = {
  uptime: '99.8%',
  totalAlertes: 47,
  alertesAcquittees: 42,
  alertesActives: 5,
  capteurActifs: 7,
  derniereMAJ: new Date().toLocaleString('fr-FR'),
};

// ===== COMPOSANT BADGE =====
function Badge({ severite }: { severite: 'critical' | 'warning' }) {
  return severite === 'critical'
    ? <span className="text-xs bg-red-100 text-red-700 border border-red-300 px-2 py-0.5 rounded-full font-semibold">🔴 Critical</span>
    : <span className="text-xs bg-yellow-100 text-yellow-700 border border-yellow-300 px-2 py-0.5 rounded-full font-semibold">⚠️ Warning</span>;
}

// ===== PAGE PRINCIPALE =====
export default function Admin() {
  const { isAdmin } = useUser();
  const [seuils, setSeuils] = useState<Seuil[]>(SEUILS_INITIAUX);
  const [seuilEdite, setSeuilEdite] = useState<number | null>(null);
  const [tempMin, setTempMin] = useState('');
  const [tempMax, setTempMax] = useState('');
  const [saveMsg, setSaveMsg] = useState('');

  if (!isAdmin) {
    return (
      <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-xl">
        <h2 className="text-red-700 font-bold text-xl">⛔ Accès refusé</h2>
        <p className="text-red-600 mt-2">Cette page est réservée aux administrateurs.</p>
      </div>
    );
  }

  // Ouvrir l'édition d'un seuil
  const ouvrirEdition = (index: number) => {
    setSeuilEdite(index);
    setTempMin(String(seuils[index].min));
    setTempMax(String(seuils[index].max));
    setSaveMsg('');
  };

  // Sauvegarder le seuil modifié
  const sauvegarderSeuil = () => {
    if (seuilEdite === null) return;
    const min = parseFloat(tempMin);
    const max = parseFloat(tempMax);
    if (isNaN(min) || isNaN(max) || min >= max) {
      setSaveMsg('❌ Valeurs invalides (min doit être < max)');
      return;
    }
    setSeuils(prev => prev.map((s, i) => i === seuilEdite ? { ...s, min, max } : s));
    setSeuilEdite(null);
    setSaveMsg('✅ Seuil mis à jour avec succès');
    setTimeout(() => setSaveMsg(''), 3000);
  };

  return (
    <div className="space-y-8">

      {/* En-tête */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">⚙️ Administration</h1>
        <p className="text-gray-500 mt-1">Gestion et configuration du système</p>
      </div>

      {/* ===== STATISTIQUES SYSTÈME ===== */}
      <section>
        <h2 className="text-xl font-bold text-gray-700 mb-4">📊 Statistiques Système</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { label: 'Disponibilité', value: STATS_SYSTEME.uptime,             color: 'green' },
            { label: 'Total alertes', value: STATS_SYSTEME.totalAlertes,        color: 'gray' },
            { label: 'Acquittées',    value: STATS_SYSTEME.alertesAcquittees,   color: 'green' },
            { label: 'Actives',       value: STATS_SYSTEME.alertesActives,      color: 'red' },
            { label: 'Capteurs actifs',value: STATS_SYSTEME.capteurActifs,      color: 'blue' },
            { label: 'Dernière MAJ',  value: STATS_SYSTEME.derniereMAJ,         color: 'gray' },
          ].map((stat, i) => (
            <div key={i} className={`bg-white rounded-xl shadow-sm p-4 border-l-4 ${
              stat.color === 'green' ? 'border-green-500' :
              stat.color === 'red'   ? 'border-red-500'   :
              stat.color === 'blue'  ? 'border-blue-500'  : 'border-gray-300'
            }`}>
              <p className="text-xs text-gray-500">{stat.label}</p>
              <p className={`text-xl font-bold mt-1 ${
                stat.color === 'green' ? 'text-green-600' :
                stat.color === 'red'   ? 'text-red-600'   :
                stat.color === 'blue'  ? 'text-blue-600'  : 'text-gray-700'
              }`}>{stat.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== GESTION DES SEUILS ===== */}
      <section>
        <h2 className="text-xl font-bold text-gray-700 mb-4">🎛️ Gestion des Seuils d'Alerte</h2>

        {saveMsg && (
          <div className={`mb-4 px-4 py-2 rounded-lg text-sm font-medium ${
            saveMsg.startsWith('✅') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
          }`}>
            {saveMsg}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {seuils.map((seuil, i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{seuil.icone}</span>
                  <h3 className="font-bold text-gray-800">{seuil.capteur}</h3>
                </div>
                {seuilEdite !== i && (
                  <button
                    onClick={() => ouvrirEdition(i)}
                    className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-600 px-3 py-1.5 rounded-lg transition"
                  >
                    ✏️ Modifier
                  </button>
                )}
              </div>

              {seuilEdite === i ? (
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <label className="text-xs text-gray-500 font-medium">Min ({seuil.unite})</label>
                      <input
                        type="number"
                        value={tempMin}
                        onChange={e => setTempMin(e.target.value)}
                        className="w-full mt-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-green-500"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="text-xs text-gray-500 font-medium">Max ({seuil.unite})</label>
                      <input
                        type="number"
                        value={tempMax}
                        onChange={e => setTempMax(e.target.value)}
                        className="w-full mt-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-green-500"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setSeuilEdite(null)}
                      className="flex-1 py-2 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition"
                    >
                      Annuler
                    </button>
                    <button
                      onClick={sauvegarderSeuil}
                      className="flex-1 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition"
                    >
                      ✅ Sauvegarder
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-4">
                  <div className="flex-1 bg-gray-50 rounded-lg p-3 text-center">
                    <p className="text-xs text-gray-500">Min</p>
                    <p className="text-lg font-bold text-gray-700">{seuil.min} {seuil.unite}</p>
                  </div>
                  <span className="text-gray-400 font-bold">—</span>
                  <div className="flex-1 bg-gray-50 rounded-lg p-3 text-center">
                    <p className="text-xs text-gray-500">Max</p>
                    <p className="text-lg font-bold text-gray-700">{seuil.max} {seuil.unite}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ===== JOURNAL DES ACQUITTEMENTS ===== */}
      <section>
        <h2 className="text-xl font-bold text-gray-700 mb-4">📋 Journal des Acquittements</h2>
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-4 py-3 text-sm font-semibold text-gray-600">Alerte</th>
                <th className="text-left px-4 py-3 text-sm font-semibold text-gray-600">Sévérité</th>
                <th className="text-left px-4 py-3 text-sm font-semibold text-gray-600">Acquitté par</th>
                <th className="text-left px-4 py-3 text-sm font-semibold text-gray-600">Date</th>
              </tr>
            </thead>
            <tbody>
              {JOURNAL_INITIAL.map((entry, i) => (
                <tr key={entry.id} className={`border-b border-gray-100 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                  <td className="px-4 py-3 text-sm text-gray-800">{entry.alerte}</td>
                  <td className="px-4 py-3"><Badge severite={entry.severite} /></td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-700">{entry.acquittePar}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{entry.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

    </div>
  );
}
