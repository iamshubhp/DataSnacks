import { motion } from 'framer-motion';

const RANK_COLORS = ['#FFD700', '#C0C0C0', '#CD7F32', '#94a3b8', '#94a3b8'];
const RANK_ICONS = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣'];

export default function Leaderboard({ scores }) {
  if (!scores.length) {
    return (
      <div className="text-center py-8 text-slate-500 font-mono text-sm">
        No scores yet. Be the first! 🚀
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {scores.map((entry, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.08 }}
          className="flex items-center gap-3 p-3 rounded-xl bg-dark-600/50 border border-slate-700/50 hover:border-slate-600 transition-colors"
        >
          <span className="text-xl w-7 text-center">{RANK_ICONS[i]}</span>
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center font-display font-bold text-sm"
            style={{ backgroundColor: RANK_COLORS[i] + '20', color: RANK_COLORS[i], border: `1px solid ${RANK_COLORS[i]}40` }}
          >
            {entry.initials}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-sm" style={{ color: RANK_COLORS[i] }}>
                {entry.score.toLocaleString()}
              </span>
              <span className="text-xs font-mono px-1.5 py-0.5 rounded"
                style={{
                  backgroundColor: RANK_COLORS[i] + '15',
                  color: RANK_COLORS[i],
                  border: `1px solid ${RANK_COLORS[i]}30`,
                }}
              >
                {entry.grade}
              </span>
            </div>
            <div className="text-xs text-slate-500 font-mono">{entry.date}</div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
