import { useState, useCallback } from 'react';

export function useLeaderboard() {
  const STORAGE_KEY = 'datasnacks_leaderboard';
  const MAX_ENTRIES = 5;

  const getScores = useCallback(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }, []);

  const addScore = useCallback((initials, score, grade) => {
    const scores = getScores();
    const entry = { initials: initials.toUpperCase().slice(0, 3), score, grade, date: new Date().toLocaleDateString() };
    const updated = [...scores, entry]
      .sort((a, b) => b.score - a.score)
      .slice(0, MAX_ENTRIES);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  }, [getScores]);

  return { getScores, addScore };
}
