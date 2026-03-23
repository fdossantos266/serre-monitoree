import { useHistoryData } from '../hooks/useHistoryData';
import TemperatureChart from '../components/TemperatureChart';
import SoilChart from '../components/SoilChart';
import LightChart from '../components/LightChart';

export default function Stats() {
  const { data, loading, error } = useHistoryData();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement des données historiques...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg">
        <h2 className="text-red-700 font-bold text-xl mb-2">❌ Erreur</h2>
        <p className="text-red-600">{error.message}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">📊 Statistiques Détaillées</h1>
        <p className="text-gray-600 mt-1">
          Historique des dernières 24 heures • {data?.length || 0} points de données
        </p>
      </div>

      {/* Indicateurs rapides */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-red-500 to-red-600 text-white rounded-lg p-4 shadow-lg">
          <div className="text-sm opacity-90">Température moyenne</div>
          <div className="text-3xl font-bold mt-1">
            {data && data.length > 0 
              ? (data.reduce((acc, d) => acc + (d.temperature || 0), 0) / data.length).toFixed(1)
              : '--'
            }°C
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg p-4 shadow-lg">
          <div className="text-sm opacity-90">Humidité moyenne</div>
          <div className="text-3xl font-bold mt-1">
            {data && data.length > 0 
              ? (data.reduce((acc, d) => acc + (d.humidity || 0), 0) / data.length).toFixed(0)
              : '--'
            }%
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-lg p-4 shadow-lg">
          <div className="text-sm opacity-90">Humidité Sol moyenne</div>
          <div className="text-3xl font-bold mt-1">
            {data && data.length > 0 
              ? (data.reduce((acc, d) => acc + (d.soil_moisture || 0), 0) / data.length).toFixed(0)
              : '--'
            }%
          </div>
        </div>

        <div className="bg-gradient-to-br from-amber-500 to-amber-600 text-white rounded-lg p-4 shadow-lg">
          <div className="text-sm opacity-90">Luminosité moyenne</div>
          <div className="text-3xl font-bold mt-1">
            {data && data.length > 0 
              ? (data.reduce((acc, d) => acc + (d.light || 0), 0) / data.length).toFixed(0)
              : '--'
            } lux
          </div>
        </div>
      </div>

      {/* Graphique Température & Humidité */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          🌡️ Température & 💧 Humidité Air
        </h2>
        <TemperatureChart data={data || []} />
      </div>

      {/* Graphiques côte à côte */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Humidité Sol */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            🌿 Humidité du Sol
          </h2>
          <SoilChart data={data || []} />
        </div>

        {/* Luminosité */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            ☀️ Luminosité
          </h2>
          <LightChart data={data || []} />
        </div>
      </div>

      {/* Info */}
      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
        <p className="text-blue-700 text-sm">
          💡 <strong>Info :</strong> Les graphiques se mettent à jour automatiquement toutes les minutes.
          Passez votre souris sur les courbes pour voir les valeurs détaillées.
        </p>
      </div>
    </div>
  );
}
