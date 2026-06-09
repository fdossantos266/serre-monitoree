import { useSerreData } from '../hooks/useSerreData';

export default function Dashboard() {
  const { sensors, alerts, stats, health } = useSerreData();

  if (sensors.loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement des données...</p>
        </div>
      </div>
    );
  }

  if (sensors.error) {
    return (
      <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg">
        <h2 className="text-red-700 font-bold text-xl mb-2">❌ Erreur de connexion</h2>
        <p className="text-red-600 mb-4">{sensors.error.message}</p>
        <button 
          onClick={() => window.location.reload()}
          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
        >
          🔄 Réessayer
        </button>
      </div>
    );
  }

  const latest = sensors.data?.[0];

  return (
    <div className="space-y-6">
      {/* Titre */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">🏠 Dashboard</h1>
        <p className="text-gray-600 mt-1">Vue d'ensemble de votre serre en temps réel</p>
      </div>

      {/* Cartes de données principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Température */}
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-red-100 p-3 rounded-lg">
              <span className="text-3xl">🌡️</span>
            </div>
            <span className="text-green-500 text-sm font-semibold flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              En ligne
            </span>
          </div>
          <h3 className="text-gray-500 text-sm font-medium mb-1">Température</h3>
          <p className="text-3xl font-bold text-gray-800">
            {latest?.temperature?.toFixed(1) || '--'}°C
          </p>
          <p className="text-xs text-gray-400 mt-2">Optimal : 20-28°C</p>
        </div>

        {/* Humidité Air */}
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <span className="text-3xl">💧</span>
            </div>
            <span className="text-green-500 text-sm font-semibold flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              En ligne
            </span>
          </div>
          <h3 className="text-gray-500 text-sm font-medium mb-1">Humidité Air</h3>
          <p className="text-3xl font-bold text-gray-800">
            {latest?.humidity?.toFixed(0) || '--'}%
          </p>
          <p className="text-xs text-gray-400 mt-2">Optimal : 40-70%</p>
        </div>

        {/* Humidité Sol */}
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-green-100 p-3 rounded-lg">
              <span className="text-3xl">🌿</span>
            </div>
            <span className="text-green-500 text-sm font-semibold flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              En ligne
            </span>
          </div>
          <h3 className="text-gray-500 text-sm font-medium mb-1">Humidité Sol</h3>
          <p className="text-3xl font-bold text-gray-800">
            {latest?.soil_moisture?.toFixed(0) || '--'}%
          </p>
          <p className="text-xs text-gray-400 mt-2">Optimal : 35-65%</p>
        </div>

        {/* Luminosité */}
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-yellow-100 p-3 rounded-lg">
              <span className="text-3xl">☀️</span>
            </div>
            <span className="text-green-500 text-sm font-semibold flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              En ligne
            </span>
          </div>
          <h3 className="text-gray-500 text-sm font-medium mb-1">Luminosité</h3>
          <p className="text-3xl font-bold text-gray-800">
            {latest?.light?.toFixed(0) || '--'}
          </p>
          <p className="text-xs text-gray-400 mt-2">lux</p>
        </div>
      </div>

      {/* Statistiques et Alertes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Statistiques */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            📊 Statistiques (24h)
          </h2>
          {stats.data ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600 font-medium">Total lectures</span>
                <span className="text-2xl font-bold text-gray-800">
                  {stats.data.total_readings?.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600 font-medium">Capteurs actifs</span>
                <span className="text-2xl font-bold text-green-600">
                  {stats.data.active_sensors}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600 font-medium">Alertes actives</span>
                <span className={`text-2xl font-bold ${
                  stats.data.active_alerts > 0 ? 'text-red-600' : 'text-green-600'
                }`}>
                  {stats.data.active_alerts}
                </span>
              </div>
            </div>
          ) : (
            <p className="text-gray-400">Chargement...</p>
          )}
        </div>

        {/* Alertes */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            🔔 Alertes
            <span className="bg-red-100 text-red-600 text-sm px-2 py-1 rounded-full">
              {alerts.data?.length || 0}
            </span>
          </h2>
          {alerts.data && alerts.data.length > 0 ? (
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {alerts.data.slice(0, 5).map((alert) => (
                <div
                  key={alert.id}
                  className={`p-4 rounded-lg border-l-4 ${
                    alert.severity === 'critical'
                      ? 'bg-red-50 border-red-500'
                      : 'bg-yellow-50 border-yellow-500'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800 text-sm">
                        {alert.message}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(alert.created_at).toLocaleString('fr-FR')}
                      </p>
                    </div>
                    <span
                      className={`text-xs px-2 py-1 rounded-full font-semibold ${
                        alert.severity === 'critical'
                          ? 'bg-red-200 text-red-800'
                          : 'bg-yellow-200 text-yellow-800'
                      }`}
                    >
                      {alert.severity}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-8">
              <span className="text-6xl mb-3">✅</span>
              <p className="text-gray-600 font-medium">Aucune alerte active</p>
              <p className="text-gray-400 text-sm mt-1">Tous les systèmes fonctionnent normalement</p>
            </div>
          )}
        </div>
      </div>

      {/* Backend Status */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">🔌 État du Backend</h2>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-gray-600">MQTT:</span>
            {health.data?.mqtt?.connected ? (
              <span className="flex items-center gap-2 text-green-600 font-semibold">
                <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
                Connecté
              </span>
            ) : (
              <span className="flex items-center gap-2 text-red-600 font-semibold">
                <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                Déconnecté
              </span>
            )}
          </div>
          {latest && (
            <div className="text-sm text-gray-500 ml-auto">
              Dernière mise à jour: {new Date(latest.time).toLocaleTimeString('fr-FR')}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
