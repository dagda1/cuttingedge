import { useCallback, useEffect, useSyncExternalStore } from 'react';

export type ThemeMode = 'light' | 'dark';

const storageKey = 'theme';

function systemMode(): ThemeMode {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getSnapshot(): ThemeMode {
  const saved = localStorage.getItem(storageKey);

  return saved === 'light' || saved === 'dark' ? saved : systemMode();
}

function getServerSnapshot(): ThemeMode {
  return 'light';
}

function subscribe(callback: () => void): () => void {
  const handler = (event: StorageEvent): void => {
    if (event.key === storageKey) {
      callback();
    }
  };

  window.addEventListener('storage', handler);

  return () => window.removeEventListener('storage', handler);
}

export function useThemeMode(): { mode: ThemeMode; toggle: () => void } {
  const mode = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
  }, [mode]);

  const toggle = useCallback(() => {
    localStorage.setItem(storageKey, getSnapshot() === 'light' ? 'dark' : 'light');
    window.dispatchEvent(new StorageEvent('storage', { key: storageKey }));
  }, []);

  return { mode, toggle };
}
