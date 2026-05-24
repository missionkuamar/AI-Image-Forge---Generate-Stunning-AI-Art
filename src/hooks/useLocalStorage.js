// useLocalStorage.js - Array return version
import { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';

export function useLocalStorage(key, initialValue, options = {}) {
  const { encrypt = false, version = '1.0' } = options;
  
  const readValue = useCallback(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (!item) return initialValue;
      
      const parsed = JSON.parse(item);
      
      if (parsed._version && parsed._version !== version) {
        console.warn(`Data version mismatch for ${key}. Migrating...`);
        return initialValue;
      }
      
      return parsed._data !== undefined ? parsed._data : parsed;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  }, [key, initialValue, version]);

  const [storedValue, setStoredValue] = useState(readValue);
  const [loading, setLoading] = useState(false);

  const setValue = useCallback((value) => {
    try {
      setLoading(true);
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      
      const toStore = {
        _data: valueToStore,
        _version: version,
        _timestamp: new Date().toISOString()
      };
      
      window.localStorage.setItem(key, JSON.stringify(toStore));
      
      window.dispatchEvent(new CustomEvent('local-storage-update', { 
        detail: { key, newValue: valueToStore } 
      }));
      
      toast.success('Changes saved successfully!');
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
      toast.error('Failed to save changes');
    } finally {
      setLoading(false);
    }
  }, [key, storedValue, version]);

  const removeValue = useCallback(() => {
    try {
      window.localStorage.removeItem(key);
      setStoredValue(initialValue);
      toast.success('Data cleared successfully');
    } catch (error) {
      console.error(`Error removing localStorage key "${key}":`, error);
      toast.error('Failed to clear data');
    }
  }, [key, initialValue]);

  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === key) {
        setStoredValue(readValue());
      }
    };
    
    const handleCustomEvent = (e) => {
      if (e.detail.key === key) {
        setStoredValue(e.detail.newValue);
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('local-storage-update', handleCustomEvent);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('local-storage-update', handleCustomEvent);
    };
  }, [key, readValue]);

  // Return as array for array destructuring
  return [storedValue, setValue, removeValue, loading];
}