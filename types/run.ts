// types/run.ts
export interface RunRecord {
  id: string;
  date: string; // ISO format or locale string
  distance: number; // meter 단위
  time: number; // seconds
  pace: number; // m/s or min/km
  coordinates: Coordinate[];
}

export interface Coordinate {
  latitude: number;
  longitude: number;
  timestamp: number;
}

export interface RunState {
  isRunning: boolean;
  distance: number;
  time: number;
  coordinates: Coordinate[];
  startRun: () => void;
  stopRun: () => void;
  addCoordinate: (coord: Coordinate) => void;
  addDistance: (d: number) => void;
  addTime: (t: number) => void;
  reset: () => void;
  saveRun: (run: RunRecord) => Promise<void>;
}