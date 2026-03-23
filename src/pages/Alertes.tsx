import { useState, useEffect, useCallback } from 'react';
import type { Alert } from '../types';
import { getAllAlerts, acknowledgeAlert, acknowledgeAllAlerts } from '../services/api';

type Filtre = 'toutes' | 'warning' | 'critical' | 'acquittees';

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleString('fr-FR', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

function BadgeSeverite({ severity }: { severity: string }) {
  const styles =
    severity === 'critical'
      ? 'bg-red-100 text-red-700 border border-red-300'
      : 'bg-yellow-100 text-yellow-700 border border-yellow-300';
  return (
    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${styles}`}>
      {severity === 'critical' ? '🔴 Critical' : '⚠️ Warning'}
    </span>
  );
}

export default function Alertes() {
  const [alertes, setAlertes] = useState<Alert[]>([]);
  const [filtre, setFiltre] = useState<Filtre>('toutes');
  const [loading, setLoading] = useState(true);
  const [acquittementEnCours, setAcquittementEnCours] = useState<number | null>(null);
  const [acquittementToutEnCours, setAcquittementToutEnCours] = useState(false);

  const chargerAlertes = useCallback(async () => {
    try {
      // Charge toutes les alertes (acquittées et non acquittées)
      const [nonAcq, acq] = await Promise.all([
        getAllAlerts(false),
        getAllAlerts(true),
      ]);
      setAlertes([...nonAcq, ...acq]);
    } catch (err) {
      console.error('Erreur chargement alertes:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    chargerAlertes();
    // Rafraîchissement toutes les 30s
    const interval = setInterval(chargerAlertes, 30000);
    return () => clearInterval(interval);
  }, [chargerAlertes]);

  const handleAcquitter = async (id: number) => {
    setAcquittementEnCours(id);
    try {
      await acknowledgeAlert(id);
      setAlertes(prev =>
        prev.map(a => a.id === id ? { ...a, acknowledged: true, acknowledged_at: new Date().toISOString() } : a)
      );
    } catch (err) {
      console.error('Erreur acquittement:', err);
    } finally {
      setAcquittementEnCours(null);
    }
  };

  const handleAcquitterToutes = async () => {
    setAcquittementToutEnCours(true);
    try {
      await acknowledgeAllAlerts();
      setAlertes(prev =>
        prev.map(a => ({ ...a, acknowledged: true, acknowledged_at: new Date().toISOString() }))
      );
    } catch (err) {
      console.error('Erreur acquittement global:', err);
    } finally {
      setAcquittementToutEnCours(false);
    }
  };

  // Filtrage
  const alertesFiltrees = alertes.filter(a => {
    if (filtre === 'acquittees') return a.acknowledged;
    if (filtre === 'toutes') return !a.acknowledged;
    return !a.acknowledged && a.severity === filtre;
  });

  const nonAcquittees = alertes.filter(a => !a.acknowledged);
  const nbCritical = nonAcquittees.filter(a => a.severity === 'critical').length;
  const nbWarning = nonAcquittees.filter(a => a.severity === 'warning').length;

  const filtres: { key: Filtre; label: string; count?: number }[] = [
    { key: 'toutes', label: 'Actives', count: nonAcquittees.length },
    { key: 'critical', label: '🔴 Critical', count: nbCritical },
    { key: 'warning', label: '⚠️ Warning', count: nbWarning },
    { key: 'acquittees', label: '✅ Acquittées' },
  ];

  return (
    <div>
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">🔔 Alertes</h1>
          <p className="text-gray-500 text-sm mt-1">
            {nonAcquittees.length} alerte{nonAcquittees.length !== 1 ? 's' : ''} active{nonAcquittees.length !== 1 ? 's' : ''}
          </p>
        </div>
        {nonAcquittees.length > 0 && (
          <button
            onClick={handleAcquitterToutes}
            disabled={acquittementToutEnCours}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
          >
            {acquittementToutEnCours ? (
              <span className="animate-spin">⏳</span>
            ) : '✅'}
            Acquitter tout
          </button>
        )}
      </div>

      {/* Cartes résumé */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-gray-400">
          <p className="text-xs text-gray-500">Total actives</p>
          <p className="text-2xl font-bold text-gray-700">{nonAcquittees.length}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-red-500">
          <p className="text-xs text-gray-500">Critical</p>
          <p className="text-2xl font-bold text-red-600">{nbCritical}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-yellow-400">
          <p className="text-xs text-gray-500">Warning</p>
          <p className="text-2xl font-bold text-yellow-600">{nbWarning}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-green-500">
          <p className="text-xs text-gray-500">Acquittées</p>
          <p className="text-2xl font-bold text-green-600">{alertes.filter(a => a.acknowledged).length}</p>
        </div>
      </div>

      {/* Filtres */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {filtres.map(f => (
          <button
            key={f.key}
            onClick={() => setFiltre(f.key)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition border
              ${filtre === f.key
                ? 'bg-green-600 text-white border-green-600'
                : 'bg-white text-gray-600 border-gray-300 hover:border-green-400'
              }`}
          >
            {f.label}
            {f.count !== undefined && (
              <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full
                ${filtre === f.key ? 'bg-green-500' : 'bg-gray-100'}`}>
                {f.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Liste des alertes */}
      {loading ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-3 animate-pulse">⏳</p>
          <p>Chargement des alertes...</p>
        </div>
      ) : alertesFiltrees.length === 0 ? (
        <div className="text-center py-16 text-gray-400 bg-white rounded-xl shadow-sm">
          <p className="text-4xl mb-3">✅</p>
          <p className="font-medium">Aucune alerte {filtre === 'acquittees' ? 'acquittée' : 'active'}</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {alertesFiltrees.map(alerte => (
            <div
              key={alerte.id}
              className={`bg-white rounded-xl shadow-sm p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-l-4 transition
                ${alerte.severity === 'critical' ? 'border-red-500' : 'border-yellow-400'}
                ${alerte.acknowledged ? 'opacity-60' : ''}
              `}
            >
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <BadgeSeverite severity={alerte.severity} />
                  <span className="text-xs text-gray-400 font-mono">{alerte.sensor_id}</span>
                </div>
                <p className="text-gray-800 font-medium">{alerte.message}</p>
                <p className="text-xs text-gray-400">
                  🕐 {formatDate(alerte.created_at)}
                  {alerte.acknowledged && alerte.acknowledged_at && (
                    <span className="ml-2 text-green-600">
                      · Acquittée le {formatDate(alerte.acknowledged_at)}
                    </span>
                  )}
                </p>
              </div>

              {!alerte.acknowledged && (
                <button
                  onClick={() => handleAcquitter(alerte.id)}
                  disabled={acquittementEnCours === alerte.id}
                  className="shrink-0 flex items-center gap-1.5 bg-green-50 hover:bg-green-100 text-green-700 border border-green-300 px-3 py-1.5 rounded-lg text-sm font-medium transition disabled:opacity-50"
                >
                  {acquittementEnCours === alerte.id ? (
                    <span className="animate-spin text-xs">⏳</span>
                  ) : '✅'}
                  Acquitter
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
