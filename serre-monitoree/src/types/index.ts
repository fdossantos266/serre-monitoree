export interface SensorData {
  time: string;
  sensor_id: string;
  temperature?: number;
  humidity?: number;
  soil_moisture?: number;
  light?: number;
  [key: string]: any;
}

export interface Alert {
  id: number;
  sensor_id: string;
  message: string;
  severity: 'warning' | 'critical';
  created_at: string;
  acknowledged: boolean;
  acknowledged_at?: string;
  acknowledged_by?: string;
}

export interface AlertsResponse {
  data: Alert[];
  total: number;
  unacknowledged: number;
}

export interface Statistics {
  total_readings: number;
  active_sensors: number;
  active_alerts: number;
  averages: {
    avg_temperature?: number;
    avg_humidity?: number;
  };
}

export interface HealthResponse {
  status: string;
  mqtt?: {
    connected: boolean;
  };
}
