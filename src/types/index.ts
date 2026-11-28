// src/types/index.ts
// Central type definitions for Trip Journal

export interface Trip {
  id: string;
  title: string;
  notes: string;
  photoUri?: string;
  location?: TripLocation;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  tags: string[];
  mood?: TripMood;
  isFavorite: boolean;
}

export interface TripLocation {
  latitude: number;
  longitude: number;
  address?: string;
  city?: string;
  country?: string;
}

export type TripMood = 'amazing' | 'good' | 'neutral' | 'challenging' | 'rough';

export interface AppSettings {
  darkMode: boolean;
  notificationsEnabled: boolean;
  defaultView: 'list' | 'grid';
  reminderTime?: string; // HH:MM format
}

export type RootStackParamList = {
  '(tabs)': undefined;
  'trip/[id]': { id: string };
  'trip/add': undefined;
  'trip/edit': { id: string };
  'image-viewer': { uri: string; title: string };
};

export type TabParamList = {
  index: undefined;
  map: undefined;
  settings: undefined;
};

export interface FilterOptions {
  searchQuery: string;
  sortBy: 'newest' | 'oldest' | 'title' | 'favorites';
  showFavoritesOnly: boolean;
}
