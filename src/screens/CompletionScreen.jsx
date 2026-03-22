import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ConfettiExplosion from '../components/ConfettiExplosion.jsx';
import { useLeaderboard } from '../hooks/useLocalStorage.js';
import Leaderboard from '../components/Leaderboard.jsx';

const getGrade = (score, total) => {
  const pct = score / (total * 100);
  if (pct >= 0.95) return { grade: 'S+', label: 'Legendary', color: '#FFD700', emoji: '👑' };
  if (pct >= 0.85) return { grade: 'A+', label: 'Expert', color: '#39FF14', emoji: '🏆' };
  if (pct >= 0.70) return { grade: 'A',  label: 'Advanced', color: '#00F5FF', emoji: '⭐' };
  if (pct >= 0.55) return { grade: 'B',  label: 'Proficient', color: '#BF5FFF', emoji: '🎯' };
  if (pct >= 0.40) return { grade: 'C',  label: 'Developing', color: '#FF6B00', emoji: '📈' };
  return { grade: 'D', label: 'Keep Practicing', color: '#FF006E', emoji: '💪' };
};

export default function CompletionScreen({ points, totalLessons, sessionResults, onHome, onRestart }) {
  const [showConfetti, setShowConfetti] = useState(true);
  const [initials, setInitials] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [leaderboard, setLeaderboard] = useState([]);
  const { getScores, addScore } = useLeaderboard();
  const gradeInfo = getGrade(points, totalLessons);

  useEffect(() => {
    setLeaderboard(getScores());
    const timer = setTimeout(() => setShowConfetti(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = () => {
    if (initials.trim().length < 1) return;
    const updated = addScore(initials.trim(), points, gradeInfo.grade);
    setLeaderboard(updated);
    setSubmitted(true);
  };

  const correct = sessionResults.filter(r => r.correct).length;
  const accuracy = sessionResults.length ? Math.round((correct / sessionResults.length) * 100) : 0;

  return (
    <>
      <ConfettiExplosion active={showConfetti} />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen relative z-10 flex flex-col items-center justify-center px-4 py-12"
      >
        <div className="max-w-2xl w-full space-y-6">

          {/* Trophy */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 150, damping: 12, delay: 0.2 }}
            className="text-center"
          >
            <div className="text-8xl mb-2">{gradeInfo.emoji}</div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="font-display text-4xl md:text-5xl font-black"
              style={{ color: gradeInfo.color, textShadow: `0 0 30px ${gradeInfo.color}60` }}
            >
              Course Complete!
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-slate-400 mt-2 font-mono"
            >
              You've mastered NumPy & Pandas! 🐍
            </motion.p>
          </motion.div>

          {/* Score card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card rounded-2xl p-6 border space-y-4"
            style={{ borderColor: gradeInfo.color + '40' }}
          >
            {/* Grade + Points */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div
                  className="text-5xl font-display font-black"
                  style={{ color: gradeInfo.color, textShadow: `0 0 20px ${gradeInfo.color}60` }}
                >
                  {gradeInfo.grade}
                </div>
                <div className="text-xs text-slate-400 font-mono mt-1">{gradeInfo.label}</div>
              </div>
              <div>
                <div className="text-4xl font-display font-bold neon-text-yellow">
                  {points.toLocaleString()}
                </div>
                <div className="text-xs text-slate-400 font-mono mt-1">Total Points</div>
              </div>
              <div>
                <div className="text-4xl font-display font-bold neon-text-blue">
                  {accuracy}%
                </div>
                <div className="text-xs text-slate-400 font-mono mt-1">Accuracy</div>
              </div>
            </div>

            {/* Per-lesson breakdown */}
            <div className="border-t border-slate-700/50 pt-4">
              <p className="text-xs font-mono text-slate-500 mb-3">LESSON RESULTS</p>
              <div className="grid grid-cols-3 gap-2">
                {sessionResults.map((r, i) => (
                  <div
                    key={i}
                    className={`p-2 rounded-lg text-center text-xs font-mono border ${
                      r.correct
                        ? 'bg-green-500/10 border-green-500/30 text-green-400'
                        : 'bg-red-500/10 border-red-500/30 text-red-400'
                    }`}
                  >
                    <div>{r.correct ? '✅' : '❌'}</div>
                    <div className="text-slate-500 text-xs">L{i + 1}</div>
                    <div>{r.correct ? `+${r.earned}` : r.earned}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Save score */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="glass-card rounded-2xl p-5 border border-slate-700/50"
          >
            <h2 className="font-display text-sm font-bold tracking-wider text-slate-400 uppercase mb-4">
              🏆 Save Your Score
            </h2>

            {!submitted ? (
              <div className="flex gap-3">
                <input
                  type="text"
                  maxLength={3}
                  value={initials}
                  onChange={e => setInitials(e.target.value.toUpperCase())}
                  placeholder="AAA"
                  className="w-24 text-center font-display font-bold text-xl px-3 py-2 rounded-lg bg-dark-600 border border-slate-600 text-white placeholder-slate-600 focus:outline-none focus:border-neon-blue/60 uppercase"
                />
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleSubmit}
                  disabled={initials.trim().length < 1}
                  className="flex-1 py-2 rounded-lg font-display font-bold text-sm tracking-wide disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{ background: 'linear-gradient(135deg, #00F5FF, #BF5FFF)', color: '#050508' }}
                >
                  Save to Leaderboard
                </motion.button>
              </div>
            ) : (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center py-2 text-green-400 font-mono text-sm"
              >
                ✅ Score saved! You're on the board.
              </motion.div>
            )}

            <div className="mt-4">
              <Leaderboard scores={leaderboard} />
            </div>
          </motion.div>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex gap-3 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={onRestart}
              className="px-6 py-3 rounded-xl font-display font-bold text-sm border border-neon-purple/50 text-neon-purple hover:bg-neon-purple/10 transition-colors"
            >
              🔄 Play Again
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={onHome}
              className="px-6 py-3 rounded-xl font-display font-bold text-sm border border-neon-blue/50 text-neon-blue hover:bg-neon-blue/10 transition-colors"
            >
              🏠 Home
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </>
  );
}
