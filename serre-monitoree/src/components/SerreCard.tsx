import { useState } from 'react';
import type { Serre } from '../services/serresApi';
import { useUser } from '../contexts/UserContext';

interface Props {
  serre: Serre;
  onDelete?: (id: string) => void;
  onEdit?: (serre: Serre) => void;
}

export default function SerreCard({ serre, onDelete, onEdit }: Props) {
  const { isAdmin } = useUser();
  const [showDetails, setShowDetails] = useState(false);

  const getStatusColor = () => {
    if (!serre.active) return 'bg-gray-400';
    if (!serre.stats) return 'bg-yellow-400';
    
    const { temperature, humidity } = serre.stats;
    
    // Alerte si hors limites
    if (temperature > 30 || temperature < 15) return 'bg-red-500';
    if (humidity > 80 || humidity < 40) return 'bg-orange-500';
    
    return 'bg-green-500';
  };

  const getStatusLabel = () => {
    if (!serre.active) return 'Hors ligne';
    if (!serre.stats) return 'Initialisation';
    
    const { temperature, humidity } = serre.stats;
    
    if (temperature > 30 || temperature < 15) return 'Alerte Temp.';
    if (humidity > 80 || humidity < 40) return 'Alerte Hum.';
    
    return 'Normal';
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden">
      {/* Header avec status */}
      <div className="relative h-32 bg-gradient-to-br from-green-400 to-green-600 p-4 flex items-center justify-between">
        <div className="text-white">
          <h3 className="text-xl font-bold">{serre.name}</h3>
          <p className="text-sm opacity-90 mt-1">📍 {serre.location}</p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <span className={`${getStatusColor()} text-white text-xs px-3 py-1 rounded-full font-semibold flex items-center gap-1`}>
            <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
            {getStatusLabel()}
          </span>
          <span className="text-white text-xs bg-black bg-opacity-20 px-2 py-1 rounded">
            {serre.surface} m²
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-4">
        {/* Stats principales */}
        {serre.active && serre.stats ? (
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="text-center">
              <div className="text-2xl mb-1">🌡️</div>
              <div className="text-lg font-bold text-gray-800">{serre.stats.temperature}°C</div>
              <div className="text-xs text-gray-500">Température</div>
            </div>
            <div className="text-center">
              <div className="text-2xl mb-1">💧</div>
              <div className="text-lg font-bold text-gray-800">{serre.stats.humidity}%</div>
              <div className="text-xs text-gray-500">Humidité</div>
            </div>
            <div className="text-center">
              <div className="text-2xl mb-1">🌿</div>
              <div className="text-lg font-bold text-gray-800">{serre.stats.soil_moisture}%</div>
              <div className="text-xs text-gray-500">Sol</div>
            </div>
          </div>
        ) : (
          <div className="text-center py-4 text-gray-400">
            <p className="text-sm">Aucune donnée disponible</p>
          </div>
        )}

        {/* Capteurs */}
        <div className="mb-4">
          <div className="text-xs text-gray-500 mb-1">Capteurs actifs:</div>
          <div className="flex flex-wrap gap-1">
            {serre.capteurs.map(capteur => (
              <span key={capteur} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                {capteur}
              </span>
            ))}
          </div>
        </div>

        {/* Dernière mise à jour */}
        {serre.lastUpdate && (
          <div className="text-xs text-gray-400 mb-3">
            Mise à jour: {new Date(serre.lastUpdate).toLocaleString('fr-FR')}
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white text-sm py-2 rounded-lg transition"
          >
            {showDetails ? '▲ Masquer' : '▼ Détails'}
          </button>
          
          {isAdmin && (
            <>
              <button
                onClick={() => onEdit?.(serre)}
                className="bg-amber-500 hover:bg-amber-600 text-white text-sm px-4 py-2 rounded-lg transition"
              >
                ✏️
              </button>
              <button
                onClick={() => {
                  if (window.confirm(`Supprimer "${serre.name}" ?`)) {
                    onDelete?.(serre.id);
                  }
                }}
                className="bg-red-500 hover:bg-red-600 text-white text-sm px-4 py-2 rounded-lg transition"
              >
                🗑️
              </button>
            </>
          )}
        </div>

        {/* Détails dépliants */}
        {showDetails && (
          <div className="mt-4 pt-4 border-t border-gray-200 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">ID:</span>
              <span className="font-mono text-gray-800">{serre.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Nombre de capteurs:</span>
              <span className="font-semibold text-gray-800">{serre.capteurs.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Surface:</span>
              <span className="font-semibold text-gray-800">{serre.surface} m²</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Statut:</span>
              <span className={`font-semibold ${serre.active ? 'text-green-600' : 'text-red-600'}`}>
                {serre.active ? 'Actif' : 'Inactif'}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
