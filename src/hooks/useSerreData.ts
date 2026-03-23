import { usePolling } from './usePolling';
import { getLatestSensorData, getAllAlerts, getStatistics, getHealth } from '../services/api';

export function useSerreData() {
  const sensors = usePolling(getLatestSensorData, 5000);
  const alerts = usePolling(getAllAlerts, 10000);
  const stats = usePolling(getStatistics, 30000);
  const health = usePolling(getHealth, 15000);

  return { sensors, alerts, stats, health };
}
