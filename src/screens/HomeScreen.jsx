import { motion } from 'framer-motion';
import Leaderboard from '../components/Leaderboard.jsx';
import { useLeaderboard } from '../hooks/useLocalStorage.js';
import { lessons } from '../data/lessons.js';

const FEATURES = [
  { icon: '🎮', text: '9 Interactive Lessons' },
  { icon: '⚡', text: 'Points & Lives System' },
  { icon: '🔥', text: 'Streak Bonuses' },
  { icon: '🏆', text: 'Leaderboard' },
];

const LESSON_PREVIEWS = [
  { num: 1, title: 'NumPy Arrays', emoji: '🧮', level: 'Beginner', color: '#39FF14' },
  { num: 2, title: 'NumPy Operations', emoji: '⚡', level: 'Beginner', color: '#39FF14' },
  { num: 3, title: 'Reshape & Index', emoji: '🔀', level: 'Beginner', color: '#39FF14' },
  { num: 4, title: 'Pandas Series', emoji: '📊', level: 'Intermediate', color: '#00F5FF' },
  { num: 5, title: 'DataFrames', emoji: '🗃️', level: 'Intermediate', color: '#00F5FF' },
  { num: 6, title: 'Filtering Rows', emoji: '🔍', level: 'Intermediate', color: '#00F5FF' },
  { num: 7, title: 'GroupBy', emoji: '🗂️', level: 'Advanced', color: '#BF5FFF' },
  { num: 8, title: 'Missing Values', emoji: '🕳️', level: 'Advanced', color: '#BF5FFF' },
  { num: 9, title: 'Merging DFs', emoji: '🔗', level: 'Advanced', color: '#BF5FFF' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function HomeScreen({ onStart }) {
  const { getScores } = useLeaderboard();
  const scores = getScores();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen relative z-10 flex flex-col"
    >
      <div className="max-w-5xl mx-auto w-full px-4 py-8 md:py-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="space-y-8"
        >
          {/* Hero */}
          <motion.div variants={itemVariants} className="text-center space-y-4">
            <motion.div
              initial={{ scale: 0, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 12 }}
              className="text-6xl mb-4"
            >
              🍜
            </motion.div>

            <h1 className="font-display text-4xl md:text-6xl font-black tracking-tight leading-none">
              <span className="neon-text-blue">Data</span>
              <span className="gradient-text">Snacks</span>
            </h1>

            <p className="font-display text-sm md:text-base tracking-widest text-slate-400 uppercase">
              Learn NumPy & Pandas — The Fun Way
            </p>

            <p className="max-w-lg mx-auto text-slate-300 text-sm md:text-base leading-relaxed">
              Master Python's most powerful data libraries by exploring a{' '}
              <span className="text-neon-yellow font-semibold">Global Snack Database</span>.
              Earn points, maintain your streak, and climb the leaderboard!
            </p>
          </motion.div>

          {/* Feature badges */}
          <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-3">
            {FEATURES.map((f, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-dark-600/80 border border-slate-700 text-sm text-slate-300"
              >
                <span>{f.icon}</span>
                <span className="font-mono text-xs">{f.text}</span>
              </div>
            ))}
          </motion.div>

          {/* Main content grid */}
          <div className="grid md:grid-cols-3 gap-6">

            {/* Lesson roadmap */}
            <motion.div variants={itemVariants} className="md:col-span-2 glass-card rounded-2xl p-5 border border-slate-700/50">
              <h2 className="font-display text-sm font-bold tracking-wider text-slate-400 uppercase mb-4">
                🗺️ Lesson Roadmap
              </h2>
              <div className="grid grid-cols-3 gap-2">
                {LESSON_PREVIEWS.map((l) => (
                  <div
                    key={l.num}
                    className="group relative p-3 rounded-xl bg-dark-700/50 border border-slate-700/50 hover:border-slate-600 transition-all"
                  >
                    <div className="flex items-start justify-between mb-1">
                      <span className="text-lg">{l.emoji}</span>
                      <span
                        className="text-xs font-mono px-1.5 py-0.5 rounded"
                        style={{ color: l.color, backgroundColor: l.color + '15', border: `1px solid ${l.color}30` }}
                      >
                        #{l.num}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 font-medium leading-tight">{l.title}</p>
                    <p className="text-xs mt-0.5 font-mono" style={{ color: l.color + 'aa' }}>{l.level}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right column */}
            <div className="space-y-4">
              {/* Leaderboard */}
              <motion.div variants={itemVariants} className="glass-card rounded-2xl p-5 border border-slate-700/50">
                <h2 className="font-display text-sm font-bold tracking-wider text-slate-400 uppercase mb-4">
                  🏆 Top Scores
                </h2>
                <Leaderboard scores={scores} />
              </motion.div>

              {/* Dataset preview */}
              <motion.div variants={itemVariants} className="glass-card rounded-2xl p-4 border border-neon-blue/20 neon-border-blue">
                <h2 className="font-display text-xs font-bold tracking-wider text-neon-blue uppercase mb-3">
                  🍟 Global Snack DB
                </h2>
                <div className="space-y-1.5">
                  {['snack_name 🏷️', 'country 🌍', 'calories 🔥', 'rating ⭐', 'price 💰', 'is_spicy 🌶️'].map(col => (
                    <div key={col} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-neon-blue/60 flex-shrink-0" />
                      <span className="text-xs font-mono text-slate-400">{col}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-slate-500 mt-3 font-mono">15 snacks from 10 countries</p>
              </motion.div>
            </div>
          </div>

          {/* CTA */}
          <motion.div variants={itemVariants} className="text-center space-y-3">
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(0, 245, 255, 0.4)' }}
              whileTap={{ scale: 0.96 }}
              onClick={onStart}
              className="relative inline-flex items-center gap-3 px-10 py-4 rounded-2xl font-display font-bold text-lg tracking-wide text-dark-900 overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #00F5FF, #BF5FFF)' }}
            >
              <motion.span
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
              >
                🚀
              </motion.span>
              START LEARNING
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                →
              </motion.span>
            </motion.button>
            <p className="text-xs text-slate-500 font-mono">
              {lessons.length} lessons • No account required • Progress auto-saved
            </p>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
