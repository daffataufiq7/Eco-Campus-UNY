import { useState, useCallback } from 'react';
import {
  StoredGameProgress,
  loadGameProgress,
  saveGameProgress,
  resetGameProgress,
} from '../utils/storage';

export function useGameProgress() {
  const [progress, setProgress] = useState<StoredGameProgress>(() => loadGameProgress());

  const updateProgress = useCallback(
    (updater: (prev: StoredGameProgress) => StoredGameProgress) => {
      setProgress((prev) => {
        const next = updater(prev);
        saveGameProgress(next);
        return next;
      });
    },
    []
  );

  const handleReset = useCallback(() => {
    const fresh = resetGameProgress();
    setProgress(fresh);
  }, []);

  return {
    progress,
    updateProgress,
    resetProgress: handleReset,
  };
}
