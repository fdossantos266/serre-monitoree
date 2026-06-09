import axios from 'axios';
import type { SensorData, Alert, Statistics, HealthResponse } from '../types';
import { getApiUrl } from '../config/environnements';

// L'instance axios est recréée à chaque appel pour prendre en compte
// le changement d'environnement sans avoir à recharger la page
function getApi() {
  return axios.create({
    baseURL: getApiUrl(),
    timeout: 10000,
  });
}

export const getLatestSensorData = async (): Promise<SensorData[]> => {
  const api = getApi();
  const sensors = await api.get('/api/sensors');
  const sensorId = sensors.data.data[0]?.sensor_id || 'ESP32_001';
  const response = await api.get(`/api/sensors/${sensorId}/data?hours=1`);
  return response.data.data || [];
};

export const getAllAlerts = async (acknowledged?: boolean): Promise<Alert[]> => {
  const params = acknowledged !== undefined ? `?acknowledged=${acknowledged}` : '';
  const response = await getApi().get(`/api/alerts${params}`);
  return response.data.data || [];
};

export const acknowledgeAlert = async (id: number): Promise<Alert> => {
  const response = await getApi().post(`/api/alerts/${id}/acknowledge`);
  return response.data.data;
};

export const acknowledgeAllAlerts = async (): Promise<void> => {
  await getApi().post('/api/alerts/acknowledge-all');
};

export const getStatistics = async (): Promise<Statistics> => {
  const response = await getApi().get('/api/statistics?hours=24');
  return response.data.data || response.data.statistics || response.data;
};

export const getHealth = async (): Promise<HealthResponse> => {
  const response = await getApi().get('/health');
  return response.data;
};
