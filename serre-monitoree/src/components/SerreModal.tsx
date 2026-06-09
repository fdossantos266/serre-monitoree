import { useState, useEffect } from 'react';
import type { Serre } from '../services/serresApi';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSave: (serre: Omit<Serre, 'id'>) => void;
  editingSerre?: Serre | null;
}

export default function SerreModal({ isOpen, onClose, onSave, editingSerre }: Props) {
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    surface: 0,
    capteurs: '',
    active: true,
  });

  useEffect(() => {
    if (editingSerre) {
      setFormData({
        name: editingSerre.name,
        location: editingSerre.location,
        surface: editingSerre.surface,
        capteurs: editingSerre.capteurs.join(', '),
        active: editingSerre.active,
      });
    } else {
      setFormData({
        name: '',
        location: '',
        surface: 0,
        capteurs: '',
        active: true,
      });
    }
  }, [editingSerre, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const capteursArray = formData.capteurs
      .split(',')
      .map(c => c.trim())
      .filter(c => c.length > 0);

    onSave({
      name: formData.name,
      location: formData.location,
      surface: formData.surface,
      capteurs: capteursArray,
      active: formData.active,
      lastUpdate: new Date().toISOString(),
    });

    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          {editingSerre ? '✏️ Modifier la serre' : '➕ Nouvelle serre'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Nom */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nom de la serre *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="Ex: Serre Principale"
            />
          </div>

          {/* Localisation */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Localisation *
            </label>
            <input
              type="text"
              required
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="Ex: Zone A - Bâtiment Nord"
            />
          </div>

          {/* Surface */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Surface (m²) *
            </label>
            <input
              type="number"
              required
              min="1"
              value={formData.surface}
              onChange={(e) => setFormData({ ...formData, surface: parseInt(e.target.value) })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="120"
            />
          </div>

          {/* Capteurs */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Capteurs (séparés par des virgules)
            </label>
            <input
              type="text"
              value={formData.capteurs}
              onChange={(e) => setFormData({ ...formData, capteurs: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="ESP32_001, ESP32_002"
            />
          </div>

          {/* Active */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="active"
              checked={formData.active}
              onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
              className="w-4 h-4 text-green-600 rounded focus:ring-green-500"
            />
            <label htmlFor="active" className="text-sm font-medium text-gray-700">
              Serre active
            </label>
          </div>

          {/* Boutons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
              {editingSerre ? 'Sauvegarder' : 'Créer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
