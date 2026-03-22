import { motion, AnimatePresence } from 'framer-motion';

export default function HUDBar({ points, lives, streak, maxLives = 3 }) {
  return (
    <div className="flex items-center gap-4 flex-wrap">
      {/* Points */}
      <motion.div
        key={points}
        initial={{ scale: 1.3 }}
        animate={{ scale: 1 }}
        className="flex items-center gap-1.5 bg-dark-600 border border-neon-yellow/30 rounded-lg px-3 py-1.5"
      >
        <span className="text-base">⚡</span>
        <span className="font-display text-sm font-bold neon-text-yellow">{points.toLocaleString()}</span>
        <span className="text-xs text-slate-400 font-mono">PTS</span>
      </motion.div>

      {/* Lives */}
      <div className="flex items-center gap-1.5 bg-dark-600 border border-neon-pink/30 rounded-lg px-3 py-1.5">
        <div className="flex gap-0.5">
          {Array.from({ length: maxLives }).map((_, i) => (
            <motion.span
              key={i}
              initial={i < lives ? { scale: 1 } : { scale: 0 }}
              animate={i < lives ? { scale: 1 } : { scale: 0.3, opacity: 0.3 }}
              transition={{ duration: 0.3 }}
              className="text-sm"
            >
              {i < lives ? '❤️' : '🖤'}
            </motion.span>
          ))}
        </div>
        <span className="text-xs text-slate-400 font-mono">LIVES</span>
      </div>

      {/* Streak */}
      <AnimatePresence>
        {streak >= 2 && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="flex items-center gap-1.5 bg-dark-600 border border-orange-500/30 rounded-lg px-3 py-1.5"
          >
            <span className="text-base">🔥</span>
            <span className="font-display text-sm font-bold text-orange-400">{streak}</span>
            <span className="text-xs text-slate-400 font-mono">STREAK</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
