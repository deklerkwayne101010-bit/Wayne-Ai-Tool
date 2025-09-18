import { useEffect, useRef, useCallback } from 'react';
import { AutoSaveOptions, SavedState } from '@/types/editor';

export function useAutoSave<T>(
  data: T,
  options: AutoSaveOptions
) {
  const { key, delay = 30000, maxVersions = 10 } = options;
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastSavedDataRef = useRef<string | undefined>(undefined);

  // Get all saved versions
  const getSavedVersions = useCallback((): SavedState[] => {
    try {
      const saved = localStorage.getItem(`autosave_${key}_versions`);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }, [key]);

  // Save current version
  const saveVersion = useCallback((data: T) => {
    try {
      const versions = getSavedVersions();
      const newVersion: SavedState = {
        data,
        timestamp: Date.now(),
        version: versions.length + 1
      };

      // Keep only the most recent versions
      const updatedVersions = [newVersion, ...versions].slice(0, maxVersions);

      localStorage.setItem(`autosave_${key}_versions`, JSON.stringify(updatedVersions));
      localStorage.setItem(`autosave_${key}_current`, JSON.stringify(newVersion));

      lastSavedDataRef.current = JSON.stringify(data);
    } catch (error) {
      console.warn('Auto-save failed:', error);
    }
  }, [key, maxVersions, getSavedVersions]);

  // Get current saved state
  const getCurrentSaved = useCallback((): SavedState | null => {
    try {
      const saved = localStorage.getItem(`autosave_${key}_current`);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  }, [key]);

  // Clear all saved data
  const clearSavedData = useCallback(() => {
    try {
      localStorage.removeItem(`autosave_${key}_versions`);
      localStorage.removeItem(`autosave_${key}_current`);
      lastSavedDataRef.current = undefined;
    } catch (error) {
      console.warn('Failed to clear auto-save data:', error);
    }
  }, [key]);

  // Auto-save effect
  useEffect(() => {
    const currentDataString = JSON.stringify(data);

    // Only save if data has actually changed
    if (currentDataString !== lastSavedDataRef.current) {
      // Clear existing timeout
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      // Set new timeout for auto-save
      timeoutRef.current = setTimeout(() => {
        saveVersion(data);
      }, delay);
    }

    // Cleanup timeout on unmount
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [data, delay]); // Removed saveVersion from dependencies to prevent infinite loop

  // Manual save function
  const manualSave = useCallback(() => {
    saveVersion(data);
  }, [data]); // Removed saveVersion from dependencies to prevent infinite loop

  // Check if there's unsaved data
  const hasUnsavedChanges = useCallback(() => {
    const currentDataString = JSON.stringify(data);
    const saved = getCurrentSaved();
    return saved ? currentDataString !== JSON.stringify(saved.data) : true;
  }, [data, getCurrentSaved]);

  return {
    saveVersion: manualSave,
    getSavedVersions,
    getCurrentSaved,
    clearSavedData,
    hasUnsavedChanges
  };
}

// Hook for managing auto-save notifications
export function useAutoSaveNotifications() {
  const showSaveNotification = useCallback((message: string, type: 'success' | 'info' | 'warning' = 'info') => {
    // You can integrate this with your notification system
    console.log(`[${type.toUpperCase()}] ${message}`);
  }, []);

  const notifyAutoSave = useCallback(() => {
    showSaveNotification('Design auto-saved', 'success');
  }, [showSaveNotification]);

  const notifyManualSave = useCallback(() => {
    showSaveNotification('Design saved successfully', 'success');
  }, [showSaveNotification]);

  const notifyRecoveryAvailable = useCallback(() => {
    showSaveNotification('Previous session recovered', 'info');
  }, [showSaveNotification]);

  return {
    notifyAutoSave,
    notifyManualSave,
    notifyRecoveryAvailable
  };
}