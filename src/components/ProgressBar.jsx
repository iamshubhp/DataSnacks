import { motion } from 'framer-motion';

export default function ProgressBar({ current, total }) {
  const pct = Math.round((current / total) * 100);

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs font-mono text-slate-400">
          Lesson {current}/{total}
        </span>
        <span className="text-xs font-mono neon-text-blue">{pct}%</span>
      </div>
      <div className="h-2 bg-dark-600 rounded-full overflow-hidden border border-slate-700">
        <motion.div
          className="h-full rounded-full progress-glow"
          style={{
            background: 'linear-gradient(90deg, #00F5FF, #BF5FFF, #FF006E)',
          }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
