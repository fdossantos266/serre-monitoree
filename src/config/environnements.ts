// src/config/environnements.ts

export type Environnement = 'demo' | 'raspberry';

export interface ConfigEnvironnement {
  nom: string;
  description: string;
  url: string;
  icone: string;
  couleur: string;
}

export const ENVIRONNEMENTS: Record<Environnement, ConfigEnvironnement> = {
  demo: {
    nom: 'Mode Démo',
    description: 'Données simulées en local',
    url: 'http://localhost:3000',
    icone: '🎭',
    couleur: 'blue',
  },
  raspberry: {
    nom: 'Raspberry Pi',
    description: 'Données réelles de la serre',
    url: 'http://172.20.21.34:3000',
    icone: '🍓',
    couleur: 'green',
  },
};

const CLE_STORAGE = 'serre_environnement';

export function getEnvironnementActuel(): Environnement {
  const saved = localStorage.getItem(CLE_STORAGE);
  if (saved === 'raspberry' || saved === 'demo') return saved;
  return 'demo'; // par défaut
}

export function setEnvironnement(env: Environnement): void {
  localStorage.setItem(CLE_STORAGE, env);
}

export function getApiUrl(): string {
  return ENVIRONNEMENTS[getEnvironnementActuel()].url;
}
