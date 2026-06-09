import { useState, useEffect } from 'react';
import { useUser } from '../contexts/UserContext';
import { getAllSerres, createSerre, updateSerre, deleteSerre, type Serre } from '../services/serresApi';
import SerreCard from '../components/SerreCard';
import SerreModal from '../components/SerreModal';

export default function Serres() {
  const { isAdmin } = useUser();
  const [serres, setSerres] = useState<Serre[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSerre, setEditingSerre] = useState<Serre | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    loadSerres();
  }, []);

  const loadSerres = async () => {
    setLoading(true);
    try {
      const data = await getAllSerres();
      setSerres(data);
    } catch (error) {
      console.error('Erreur chargement serres:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (serre: Omit<Serre, 'id'>) => {
    try {
      await createSerre(serre);
      await loadSerres();
    } catch (error) {
      console.error('Erreur création:', error);
    }
  };

  const handleEdit = (serre: Serre) => {
    setEditingSerre(serre);
    setModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteSerre(id);
      await loadSerres();
    } catch (error) {
      console.error('Erreur suppression:', error);
    }
  };

  const handleModalClose = () => {
    setModalOpen(false);
    setEditingSerre(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement des serres...</p>
        </div>
      </div>
    );
  }

  const activeSerres = serres.filter(s => s.active);
  const inactiveSerres = serres.filter(s => !s.active);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">🏭 Gestion des Serres</h1>
          <p className="text-gray-600 mt-1">
            {serres.length} serre{serres.length > 1 ? 's' : ''} • 
            {activeSerres.length} active{activeSerres.length > 1 ? 's' : ''}
          </p>
        </div>

        <div className="flex gap-3">
          {/* Toggle vue */}
          <div className="flex bg-gray-200 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-4 py-2 rounded-lg transition ${
                viewMode === 'grid' ? 'bg-white shadow' : 'text-gray-600'
              }`}
            >
              🔲 Grille
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-4 py-2 rounded-lg transition ${
                viewMode === 'list' ? 'bg-white shadow' : 'text-gray-600'
              }`}
            >
              📋 Liste
            </button>
          </div>

          {/* Bouton ajouter (admin seulement) */}
          {isAdmin && (
            <button
              onClick={() => {
                setEditingSerre(null);
                setModalOpen(true);
              }}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold transition flex items-center gap-2"
            >
              ➕ Nouvelle serre
            </button>
          )}
        </div>
      </div>

      {/* Stats rapides */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-lg p-4">
          <div className="text-sm opacity-90">Total serres</div>
          <div className="text-3xl font-bold mt-1">{serres.length}</div>
        </div>
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg p-4">
          <div className="text-sm opacity-90">Actives</div>
          <div className="text-3xl font-bold mt-1">{activeSerres.length}</div>
        </div>
        <div className="bg-gradient-to-br from-amber-500 to-amber-600 text-white rounded-lg p-4">
          <div className="text-sm opacity-90">Surface totale</div>
          <div className="text-3xl font-bold mt-1">
            {serres.reduce((acc, s) => acc + s.surface, 0)} m²
          </div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-lg p-4">
          <div className="text-sm opacity-90">Capteurs</div>
          <div className="text-3xl font-bold mt-1">
            {serres.reduce((acc, s) => acc + s.capteurs.length, 0)}
          </div>
        </div>
      </div>

      {/* Liste des serres actives */}
      {activeSerres.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-gray-800 mb-4">Serres Actives</h2>
          <div className={`grid gap-6 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
              : 'grid-cols-1'
          }`}>
            {activeSerres.map(serre => (
              <SerreCard
                key={serre.id}
                serre={serre}
                onDelete={isAdmin ? handleDelete : undefined}
                onEdit={isAdmin ? handleEdit : undefined}
              />
            ))}
          </div>
        </div>
      )}

      {/* Liste des serres inactives */}
      {inactiveSerres.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-gray-800 mb-4">Serres Inactives</h2>
          <div className={`grid gap-6 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
              : 'grid-cols-1'
          }`}>
            {inactiveSerres.map(serre => (
              <SerreCard
                key={serre.id}
                serre={serre}
                onDelete={isAdmin ? handleDelete : undefined}
                onEdit={isAdmin ? handleEdit : undefined}
              />
            ))}
          </div>
        </div>
      )}

      {/* Message si aucune serre */}
      {serres.length === 0 && (
        <div className="text-center py-12">
          <span className="text-6xl">🏭</span>
          <p className="text-gray-600 mt-4 text-lg">Aucune serre enregistrée</p>
          {isAdmin && (
            <button
              onClick={() => setModalOpen(true)}
              className="mt-4 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg"
            >
              Créer la première serre
            </button>
          )}
        </div>
      )}

      {/* Modal d'ajout/édition */}
      <SerreModal
        isOpen={modalOpen}
        onClose={handleModalClose}
        onSave={handleCreate}
        editingSerre={editingSerre}
      />
    </div>
  );
}
