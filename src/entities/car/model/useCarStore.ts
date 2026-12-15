'use client';

import { useState, useEffect } from 'react';

const FAV_KEY = 'abc_auto_fav';
const COMPARE_KEY = 'abc_auto_compare';

export function useCarStore() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [compare, setCompare] = useState<string[]>([]);

  useEffect(() => {
    const sync = () => {
      try {
        setFavorites(JSON.parse(localStorage.getItem(FAV_KEY) || '[]'));
        setCompare(JSON.parse(localStorage.getItem(COMPARE_KEY) || '[]'));
      } catch {
        setFavorites([]);
        setCompare([]);
      }
    };
    sync();
    window.addEventListener('abc-sync', sync);
    return () => window.removeEventListener('abc-sync', sync);
  }, []);

  const toggleFavorite = (id: string) => {
    const current: string[] = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
    const updated = current.includes(id) ? current.filter((x) => x !== id) : [id, ...current];
    localStorage.setItem(FAV_KEY, JSON.stringify(updated));
    setFavorites(updated);
    window.dispatchEvent(new Event('abc-sync'));
  };

  const toggleCompare = (id: string) => {
    const current: string[] = JSON.parse(localStorage.getItem(COMPARE_KEY) || '[]');
    const updated = current.includes(id) ? current.filter((x) => x !== id) : [id, ...current];
    localStorage.setItem(COMPARE_KEY, JSON.stringify(updated));
    setCompare(updated);
    window.dispatchEvent(new Event('abc-sync'));
  };

  return { favorites, compare, toggleFavorite, toggleCompare };
}
