import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProgressBar from '../components/ProgressBar.jsx';
import HUDBar from '../components/HUDBar.jsx';
import LevelBadge from '../components/LevelBadge.jsx';
import CodeBlock from '../components/CodeBlock.jsx';
import LessonChart from '../components/LessonChart.jsx';
import QuizSection from '../components/QuizSection.jsx';
import ConfettiExplosion from '../components/ConfettiExplosion.jsx';
import { getLevel } from '../data/lessons.js';

function renderExplanation(text) {
  // Bold (**text**) and code (`text`)
  const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="text-white font-semibold">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={i} className="px-1.5 py-0.5 rounded bg-dark-500 text-neon-blue font-mono text-sm border border-neon-blue/20">{part.slice(1, -1)}</code>;
    }
    return part;
  });
}

export default function LessonScreen({
  lesson,
  lessonIndex,
  totalLessons,
  points,
  lives,
  streak,
  maxLives,
  hintUsed,
  onAnswer,
  onHint,
  onContinue,
  onHome,
}) {
  const [answered, setAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [shake, setShake] = useState(false);

  useEffect(() => {
    setAnswered(false);
    setIsCorrect(false);
    setShowConfetti(false);
    setShake(false);
  }, [lesson.id]);

  const handleAnswer = (correct) => {
    setAnswered(true);
    setIsCorrect(correct);
    onAnswer(correct);

    if (correct) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 600);
    }
  };

  const level = getLevel(lessonIndex + 1);
  const paragraphs = lesson.explanation.split('\n\n');

  return (
    <>
      <ConfettiExplosion active={showConfetti} />

      <motion.div
        key={lesson.id}
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -40 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className={`min-h-screen relative z-10 ${shake ? 'animate-bounce' : ''}`}
      >
        <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">

          {/* Top bar */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              <button
                onClick={onHome}
                className="text-slate-500 hover:text-slate-300 transition-colors text-sm font-mono flex items-center gap-1"
              >
                ← Home
              </button>
              <HUDBar points={points} lives={lives} streak={streak} maxLives={maxLives} />
            </div>
            <ProgressBar current={lessonIndex + 1} total={totalLessons} />
          </div>

          {/* Lesson header */}
          <div className="flex items-start gap-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, delay: 0.1 }}
              className="text-5xl flex-shrink-0"
            >
              {lesson.emoji}
            </motion.div>
            <div className="space-y-2">
              <LevelBadge level={level} />
              <h1 className="font-display text-2xl md:text-3xl font-black text-white">
                {lesson.title}
              </h1>
              <p className="text-xs font-mono text-slate-500">
                Lesson {lessonIndex + 1} of {totalLessons} — {lesson.concept === 'numpy' ? '🧮 NumPy' : '🐼 Pandas'}
              </p>
            </div>
          </div>

          {/* Explanation */}
          <div className="glass-card rounded-2xl p-5 border border-slate-700/50 space-y-3">
            <h2 className="text-xs font-display font-bold tracking-wider text-slate-400 uppercase flex items-center gap-2">
              <span className="w-4 h-4 rounded bg-neon-blue/20 flex items-center justify-center text-neon-blue text-xs">?</span>
              Explanation
            </h2>
            {paragraphs.map((p, i) => (
              <p key={i} className="text-sm text-slate-300 leading-relaxed">
                {renderExplanation(p)}
              </p>
            ))}
          </div>

          {/* Code block */}
          <div className="space-y-2">
            <h2 className="text-xs font-display font-bold tracking-wider text-slate-400 uppercase flex items-center gap-2 px-1">
              <span className="text-neon-purple">{'</>'}</span> Code Example
            </h2>
            <CodeBlock code={lesson.code} output={lesson.output} />
          </div>

          {/* Chart */}
          <div className="space-y-2">
            <h2 className="text-xs font-display font-bold tracking-wider text-slate-400 uppercase flex items-center gap-2 px-1">
              <span className="text-neon-green">📊</span> Data Visualization
            </h2>
            <LessonChart lesson={lesson} />
          </div>

          {/* Quiz */}
          <div className="glass-card rounded-2xl p-5 border border-neon-purple/20 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-lg">🎯</span>
              <h2 className="text-xs font-display font-bold tracking-wider text-neon-purple uppercase">
                Knowledge Check
              </h2>
            </div>
            <QuizSection
              quiz={lesson.quiz}
              onAnswer={handleAnswer}
              onHint={onHint}
              hintUsed={hintUsed}
              answered={answered}
              isCorrect={isCorrect}
            />
          </div>

          {/* Continue button */}
          <AnimatePresence>
            {answered && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-center pb-8"
              >
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={onContinue}
                  className="flex items-center gap-2 px-8 py-3.5 rounded-xl font-display font-bold text-sm tracking-wide"
                  style={{
                    background: isCorrect
                      ? 'linear-gradient(135deg, #39FF14, #00F5FF)'
                      : 'linear-gradient(135deg, #BF5FFF, #FF006E)',
                    color: '#050508',
                    boxShadow: isCorrect
                      ? '0 0 30px rgba(57, 255, 20, 0.3)'
                      : '0 0 30px rgba(191, 95, 255, 0.3)',
                  }}
                >
                  {lessonIndex + 1 < totalLessons ? (
                    <>Next Lesson <span>→</span></>
                  ) : (
                    <>Finish! 🏆</>
                  )}
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </>
  );
}
