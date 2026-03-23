import { usePolling } from './usePolling';
import type { SensorData } from '../types';

const API_URL = 'http://localhost:3000';

async function fetchHistory(): Promise<SensorData[]> {
  const response = await fetch(`${API_URL}/api/sensors/ESP32_MOCK/data?hours=24`);
  const json = await response.json();
  return json.data || [];
}

export function useHistoryData() {
  return usePolling<SensorData[]>(fetchHistory, 60000); // Mise à jour toutes les minutes
}
