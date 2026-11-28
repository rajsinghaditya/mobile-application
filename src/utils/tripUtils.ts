// src/utils/tripUtils.ts
// Utility functions for trips

import { TripMood } from '@/types';

/**
 * Get the emoji for a given mood value.
 */
export function getMoodEmoji(mood: TripMood): string {
  const map: Record<TripMood, string> = {
    amazing: '🤩',
    good: '😊',
    neutral: '😐',
    challenging: '😤',
    rough: '😰',
  };
  return map[mood] ?? '😊';
}

/**
 * Get a readable label for a mood.
 */
export function getMoodLabel(mood: TripMood): string {
  const map: Record<TripMood, string> = {
    amazing: 'Amazing',
    good: 'Good',
    neutral: 'Okay',
    challenging: 'Challenging',
    rough: 'Rough',
  };
  return map[mood] ?? 'Unknown';
}

/**
 * Generate a color for a mood (matches theme palette).
 */
export function getMoodColor(mood: TripMood): string {
  const map: Record<TripMood, string> = {
    amazing: '#34A853',
    good: '#4285F4',
    neutral: '#FBBC05',
    challenging: '#FF6B35',
    rough: '#EA4335',
  };
  return map[mood] ?? '#4285F4';
}

/**
 * Validate that a trip title is not empty.
 */
export function validateTripTitle(title: string): string | null {
  if (!title.trim()) return 'Title is required';
  if (title.trim().length < 2) return 'Title must be at least 2 characters';
  if (title.trim().length > 100) return 'Title must be under 100 characters';
  return null;
}

/**
 * Validate trip notes (optional, but if provided must have min length).
 */
export function validateTripNotes(notes: string): string | null {
  if (notes.trim().length > 2000) return 'Notes must be under 2000 characters';
  return null;
}
