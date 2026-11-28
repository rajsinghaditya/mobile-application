// src/hooks/useLocation.ts
// Hook for accessing device GPS location

import { useState, useCallback } from 'react';
import { LocationService } from '@/services/location';
import { TripLocation } from '@/types';

interface LocationState {
  location: TripLocation | null;
  isLoading: boolean;
  error: string | null;
  hasPermission: boolean | null;
}

export function useLocation() {
  const [state, setState] = useState<LocationState>({
    location: null,
    isLoading: false,
    error: null,
    hasPermission: null,
  });

  const fetchLocation = useCallback(async () => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    // Check permissions first
    const hasPermission = await LocationService.checkPermissions();
    if (!hasPermission) {
      const granted = await LocationService.requestPermissions();
      if (!granted) {
        setState({
          location: null,
          isLoading: false,
          error: 'Location permission denied. Enable it in Settings to tag trips.',
          hasPermission: false,
        });
        return;
      }
    }

    const location = await LocationService.getCurrentLocation();
    if (!location) {
      setState({
        location: null,
        isLoading: false,
        error: 'Could not determine location. Please try again.',
        hasPermission: true,
      });
      return;
    }

    setState({
      location,
      isLoading: false,
      error: null,
      hasPermission: true,
    });
  }, []);

  const clearLocation = useCallback(() => {
    setState({ location: null, isLoading: false, error: null, hasPermission: null });
  }, []);

  return {
    ...state,
    fetchLocation,
    clearLocation,
  };
}
