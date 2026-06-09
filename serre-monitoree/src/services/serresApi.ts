const API_URL = 'http://localhost:3000';

export interface Serre {
  id: string;
  name: string;
  location: string;
  surface: number; // m²
  capteurs: string[];
  active: boolean;
  lastUpdate?: string;
  stats?: {
    temperature: number;
    humidity: number;
    soil_moisture: number;
  };
}

// Données mockées en attendant le vrai backend
const mockSerres: Serre[] = [
  {
    id: 'serre-1',
    name: 'Serre Principale',
    location: 'Zone A - Bâtiment Nord',
    surface: 120,
    capteurs: ['ESP32_001', 'ESP32_002'],
    active: true,
    lastUpdate: new Date().toISOString(),
    stats: {
      temperature: 25.3,
      humidity: 62,
      soil_moisture: 45,
    }
  },
  {
    id: 'serre-2',
    name: 'Serre Expérimentale',
    location: 'Zone B - Bâtiment Sud',
    surface: 80,
    capteurs: ['ESP32_003'],
    active: true,
    lastUpdate: new Date().toISOString(),
    stats: {
      temperature: 23.8,
      humidity: 58,
      soil_moisture: 52,
    }
  },
  {
    id: 'serre-3',
    name: 'Serre de Propagation',
    location: 'Zone C - Serre tunnel',
    surface: 60,
    capteurs: ['ESP32_004'],
    active: false,
    lastUpdate: new Date(Date.now() - 3600000).toISOString(),
    stats: {
      temperature: 0,
      humidity: 0,
      soil_moisture: 0,
    }
  },
  {
    id: 'serre-4',
    name: 'Serre Hydroponique',
    location: 'Zone D - Complexe Est',
    surface: 150,
    capteurs: ['ESP32_005', 'ESP32_006', 'ESP32_007'],
    active: true,
    lastUpdate: new Date().toISOString(),
    stats: {
      temperature: 26.1,
      humidity: 70,
      soil_moisture: 0, // Hydroponique
    }
  },
];

export async function getAllSerres(): Promise<Serre[]> {
  // Simuler une requête API
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockSerres;
}

export async function getSerreById(id: string): Promise<Serre | null> {
  await new Promise(resolve => setTimeout(resolve, 200));
  return mockSerres.find(s => s.id === id) || null;
}

export async function createSerre(serre: Omit<Serre, 'id'>): Promise<Serre> {
  await new Promise(resolve => setTimeout(resolve, 500));
  const newSerre = {
    ...serre,
    id: `serre-${Date.now()}`,
  };
  mockSerres.push(newSerre);
  return newSerre;
}

export async function updateSerre(id: string, updates: Partial<Serre>): Promise<Serre> {
  await new Promise(resolve => setTimeout(resolve, 500));
  const index = mockSerres.findIndex(s => s.id === id);
  if (index === -1) throw new Error('Serre non trouvée');
  mockSerres[index] = { ...mockSerres[index], ...updates };
  return mockSerres[index];
}

export async function deleteSerre(id: string): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 500));
  const index = mockSerres.findIndex(s => s.id === id);
  if (index !== -1) mockSerres.splice(index, 1);
}
