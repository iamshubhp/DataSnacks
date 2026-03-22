import { motion } from 'framer-motion';

export default function LevelBadge({ level }) {
  const colorMap = {
    '#39FF14': 'border-green-400 text-green-400 bg-green-400/10',
    '#00F5FF': 'border-cyan-400 text-cyan-400 bg-cyan-400/10',
    '#BF5FFF': 'border-purple-400 text-purple-400 bg-purple-400/10',
  };
  const cls = colorMap[level.color] || 'border-slate-400 text-slate-400 bg-slate-400/10';

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className={`inline-flex items-center gap-1.5 border rounded-full px-3 py-1 text-xs font-display font-bold tracking-wider ${cls}`}
    >
      <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: level.color }} />
      {level.label.toUpperCase()}
    </motion.div>
  );
}
