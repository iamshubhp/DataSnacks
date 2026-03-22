import { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import AnimatedBackground from './components/AnimatedBackground.jsx';
import HomeScreen from './screens/HomeScreen.jsx';
import LessonScreen from './screens/LessonScreen.jsx';
import CompletionScreen from './screens/CompletionScreen.jsx';
import { useGameState } from './hooks/useGameState.js';
import { lessons } from './data/lessons.js';

export default function App() {
  const {
    screen,
    currentLessonIndex,
    points,
    lives,
    streak,
    lastAnswerCorrect,
    hintUsed,
    sessionResults,
    completedLessons,
    startGame,
    answerQuestion,
    useHint,
    nextLesson,
    goHome,
    MAX_LIVES,
  } = useGameState();

  const currentLesson = lessons[currentLessonIndex];

  const handleContinue = useCallback(() => {
    nextLesson(lessons.length);
  }, [nextLesson]);

  return (
    <div className="min-h-screen bg-dark-900 relative">
      <AnimatedBackground />

      <AnimatePresence mode="wait">
        {screen === 'home' && (
          <HomeScreen key="home" onStart={startGame} />
        )}

        {screen === 'lesson' && currentLesson && (
          <LessonScreen
            key={`lesson-${currentLesson.id}`}
            lesson={currentLesson}
            lessonIndex={currentLessonIndex}
            totalLessons={lessons.length}
            points={points}
            lives={lives}
            streak={streak}
            maxLives={MAX_LIVES}
            hintUsed={hintUsed}
            onAnswer={answerQuestion}
            onHint={useHint}
            onContinue={handleContinue}
            onHome={goHome}
          />
        )}

        {screen === 'completion' && (
          <CompletionScreen
            key="completion"
            points={points}
            totalLessons={lessons.length}
            sessionResults={sessionResults}
            onHome={goHome}
            onRestart={startGame}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
