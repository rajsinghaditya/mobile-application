// src/hooks/useAppState.ts
// Hook to respond to app foreground/background transitions

import { useEffect, useRef } from 'react';
import { AppState, AppStateStatus } from 'react-native';

/**
 * Calls the provided callback whenever the app transitions
 * from background/inactive to 'active' (foreground).
 * Useful for refreshing data when user returns to the app.
 */
export function useAppState(onForeground: () => void): void {
  const appStateRef = useRef<AppStateStatus>(AppState.currentState);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextState) => {
      if (
        appStateRef.current.match(/inactive|background/) &&
        nextState === 'active'
      ) {
        onForeground();
      }
      appStateRef.current = nextState;
    });

    return () => subscription.remove();
  }, [onForeground]);
}
