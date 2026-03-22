import { useState, useCallback } from 'react';

const MAX_LIVES = 3;
const POINTS_CORRECT = 100;
const POINTS_WRONG = -25;
const POINTS_HINT = -50;
const STREAK_BONUS = 50;
const STREAK_THRESHOLD = 3;

export function useGameState() {
  const [screen, setScreen] = useState('home'); // 'home' | 'lesson' | 'results' | 'completion'
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [points, setPoints] = useState(0);
  const [lives, setLives] = useState(MAX_LIVES);
  const [streak, setStreak] = useState(0);
  const [lastAnswerCorrect, setLastAnswerCorrect] = useState(null);
  const [hintUsed, setHintUsed] = useState(false);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [sessionResults, setSessionResults] = useState([]);

  const startGame = useCallback(() => {
    setScreen('lesson');
    setCurrentLessonIndex(0);
    setPoints(0);
    setLives(MAX_LIVES);
    setStreak(0);
    setLastAnswerCorrect(null);
    setHintUsed(false);
    setCompletedLessons([]);
    setSessionResults([]);
  }, []);

  const answerQuestion = useCallback((isCorrect) => {
    setLastAnswerCorrect(isCorrect);

    if (isCorrect) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      const bonus = newStreak >= STREAK_THRESHOLD ? STREAK_BONUS : 0;
      const earned = POINTS_CORRECT + bonus;
      setPoints(p => p + earned);
      setSessionResults(r => [...r, { lessonIndex: currentLessonIndex, correct: true, earned }]);
    } else {
      setStreak(0);
      setPoints(p => Math.max(0, p + POINTS_WRONG));
      setLives(l => l - 1);
      setSessionResults(r => [...r, { lessonIndex: currentLessonIndex, correct: false, earned: POINTS_WRONG }]);
    }
  }, [streak, currentLessonIndex]);

  const useHint = useCallback(() => {
    if (!hintUsed) {
      setHintUsed(true);
      setPoints(p => Math.max(0, p - POINTS_HINT));
    }
  }, [hintUsed]);

  const goToResults = useCallback(() => {
    setCompletedLessons(cl => [...cl, currentLessonIndex]);
    setScreen('results');
  }, [currentLessonIndex]);

  const nextLesson = useCallback((totalLessons) => {
    const nextIndex = currentLessonIndex + 1;
    setHintUsed(false);
    setLastAnswerCorrect(null);
    if (nextIndex >= totalLessons) {
      setScreen('completion');
    } else {
      setCurrentLessonIndex(nextIndex);
      setScreen('lesson');
    }
  }, [currentLessonIndex]);

  const goHome = useCallback(() => {
    setScreen('home');
  }, []);

  return {
    screen,
    currentLessonIndex,
    points,
    lives,
    streak,
    lastAnswerCorrect,
    hintUsed,
    completedLessons,
    sessionResults,
    startGame,
    answerQuestion,
    useHint,
    goToResults,
    nextLesson,
    goHome,
    MAX_LIVES,
    POINTS_CORRECT,
    POINTS_WRONG,
    POINTS_HINT,
    STREAK_BONUS,
    STREAK_THRESHOLD,
  };
}
