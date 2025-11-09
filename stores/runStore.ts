// stores/runStore.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import { v4 as uuidv4 } from 'uuid';
import { create } from 'zustand';
import { Coordinate, RunRecord, RunState } from "../types/run";

export const useRunStore = create<RunState>((set, get) => ({
  isRunning: false,
  distance: 0,
  time: 0,
  coordinates: [],

  startRun: () =>
    set({
      isRunning: true,
      distance: 0,
      time: 0,
      coordinates: [],
    }),

  stopRun: () => set({ isRunning: false }),

  addCoordinate: (coord: Coordinate) =>
    set((state) => ({
      coordinates: [...state.coordinates, coord],
    })),

  addDistance: (d: number) =>
    set((state) => ({ distance: state.distance + d })),

  addTime: (t: number) => set((state) => ({ time: state.time + t })),

  reset: () =>
    set({
      isRunning: false,
      distance: 0,
      time: 0,
      coordinates: [],
    }),

  saveRun: async (run: RunRecord) => {
    const prev = JSON.parse((await AsyncStorage.getItem('runs')) || '[]');
    const newRun = { ...run, id: uuidv4() };
    prev.push(newRun);
    await AsyncStorage.setItem('runs', JSON.stringify(prev));
  },
}));