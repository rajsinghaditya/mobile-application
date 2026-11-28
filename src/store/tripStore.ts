// src/store/tripStore.ts
// Zustand store for trip data and app settings

import { create } from 'zustand';
import { Trip, AppSettings, FilterOptions } from '@/types';
import { StorageService } from '@/services/storage';

interface TripState {
  trips: Trip[];
  settings: AppSettings;
  filters: FilterOptions;
  isLoading: boolean;
  error: string | null;

  // Actions
  loadTrips: () => Promise<void>;
  addTrip: (trip: Omit<Trip, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateTrip: (id: string, updates: Partial<Trip>) => Promise<void>;
  deleteTrip: (id: string) => Promise<void>;
  toggleFavorite: (id: string) => Promise<void>;
  loadSettings: () => Promise<void>;
  updateSettings: (updates: Partial<AppSettings>) => Promise<void>;
  setFilters: (filters: Partial<FilterOptions>) => void;
  clearError: () => void;

  // Computed (derived)
  getFilteredTrips: () => Trip[];
  getTripById: (id: string) => Trip | undefined;
}

const DEFAULT_SETTINGS: AppSettings = {
  darkMode: false,
  notificationsEnabled: false,
  defaultView: 'list',
};

const DEFAULT_FILTERS: FilterOptions = {
  searchQuery: '',
  sortBy: 'newest',
  showFavoritesOnly: false,
};

export const useTripStore = create<TripState>((set, get) => ({
  trips: [],
  settings: DEFAULT_SETTINGS,
  filters: DEFAULT_FILTERS,
  isLoading: false,
  error: null,

  loadTrips: async () => {
    set({ isLoading: true, error: null });
    try {
      const trips = await StorageService.getTrips();
      set({ trips, isLoading: false });
    } catch (err) {
      set({
        error: 'Failed to load trips. Please try again.',
        isLoading: false,
      });
      console.error('Error loading trips:', err);
    }
  },

  addTrip: async (tripData) => {
    set({ isLoading: true, error: null });
    try {
      const now = new Date().toISOString();
      const newTrip: Trip = {
        ...tripData,
        id: `trip_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        createdAt: now,
        updatedAt: now,
      };
      const { trips } = get();
      const updatedTrips = [newTrip, ...trips];
      await StorageService.saveTrips(updatedTrips);
      set({ trips: updatedTrips, isLoading: false });
    } catch (err) {
      set({ error: 'Failed to save trip.', isLoading: false });
      console.error('Error adding trip:', err);
    }
  },

  updateTrip: async (id, updates) => {
    set({ isLoading: true, error: null });
    try {
      const { trips } = get();
      const updatedTrips = trips.map((trip) =>
        trip.id === id
          ? { ...trip, ...updates, updatedAt: new Date().toISOString() }
          : trip
      );
      await StorageService.saveTrips(updatedTrips);
      set({ trips: updatedTrips, isLoading: false });
    } catch (err) {
      set({ error: 'Failed to update trip.', isLoading: false });
      console.error('Error updating trip:', err);
    }
  },

  deleteTrip: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const { trips } = get();
      const updatedTrips = trips.filter((trip) => trip.id !== id);
      await StorageService.saveTrips(updatedTrips);
      set({ trips: updatedTrips, isLoading: false });
    } catch (err) {
      set({ error: 'Failed to delete trip.', isLoading: false });
      console.error('Error deleting trip:', err);
    }
  },

  toggleFavorite: async (id) => {
    const { trips, updateTrip } = get();
    const trip = trips.find((t) => t.id === id);
    if (trip) {
      await updateTrip(id, { isFavorite: !trip.isFavorite });
    }
  },

  loadSettings: async () => {
    try {
      const settings = await StorageService.getSettings();
      if (settings) {
        set({ settings });
      }
    } catch (err) {
      console.error('Error loading settings:', err);
    }
  },

  updateSettings: async (updates) => {
    try {
      const { settings } = get();
      const newSettings = { ...settings, ...updates };
      await StorageService.saveSettings(newSettings);
      set({ settings: newSettings });
    } catch (err) {
      set({ error: 'Failed to save settings.' });
      console.error('Error updating settings:', err);
    }
  },

  setFilters: (filters) => {
    set((state) => ({ filters: { ...state.filters, ...filters } }));
  },

  clearError: () => set({ error: null }),

  getFilteredTrips: () => {
    const { trips, filters } = get();
    let result = [...trips];

    // Filter by favorites
    if (filters.showFavoritesOnly) {
      result = result.filter((t) => t.isFavorite);
    }

    // Filter by search query
    if (filters.searchQuery.trim()) {
      const q = filters.searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.notes.toLowerCase().includes(q) ||
          t.location?.city?.toLowerCase().includes(q) ||
          t.location?.country?.toLowerCase().includes(q) ||
          t.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    }

    // Sort
    switch (filters.sortBy) {
      case 'newest':
        result.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        break;
      case 'oldest':
        result.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
        break;
      case 'title':
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'favorites':
        result.sort((a, b) => (b.isFavorite ? 1 : 0) - (a.isFavorite ? 1 : 0));
        break;
    }

    return result;
  },

  getTripById: (id) => {
    return get().trips.find((t) => t.id === id);
  },
}));
