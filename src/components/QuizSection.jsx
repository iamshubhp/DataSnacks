import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function QuizSection({ quiz, onAnswer, onHint, hintUsed, answered, isCorrect }) {
  const [selected, setSelected] = useState(null);
  const [showHint, setShowHint] = useState(false);

  const handleSelect = (opt) => {
    if (answered) return;
    setSelected(opt.id);
    onAnswer(opt.correct);
  };

  const handleHint = () => {
    if (hintUsed || answered) return;
    setShowHint(true);
    onHint();
  };

  const getOptionStyle = (opt) => {
    if (!answered || selected !== opt.id) {
      if (answered && opt.correct) {
        return 'border-neon-green bg-green-500/10 text-green-300';
      }
      if (!answered) return 'border-slate-600 hover:border-neon-blue/60 hover:bg-dark-500 text-slate-200';
      return 'border-slate-700 text-slate-500 opacity-50';
    }
    // Selected option
    if (opt.correct) return 'border-neon-green bg-green-500/15 text-green-300 shadow-neon-green';
    return 'border-neon-pink bg-red-500/15 text-red-300 shadow-neon-pink';
  };

  const getIcon = (opt) => {
    if (!answered) return <span className="w-6 h-6 rounded-full border border-slate-600 flex items-center justify-center text-xs text-slate-500 font-mono">{opt.id.toUpperCase()}</span>;
    if (opt.correct) return <span className="text-lg">✅</span>;
    if (selected === opt.id) return <span className="text-lg">❌</span>;
    return <span className="w-6 h-6 rounded-full border border-slate-700 flex items-center justify-center text-xs text-slate-600 font-mono">{opt.id.toUpperCase()}</span>;
  };

  return (
    <div className="space-y-4">
      {/* Question header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-mono text-neon-blue border border-neon-blue/30 rounded px-2 py-0.5">QUIZ</span>
            <span className="text-xs text-slate-500 font-mono">+100 pts for correct</span>
          </div>
          <h3 className="text-base font-semibold text-slate-100 leading-relaxed">
            {quiz.question}
          </h3>
        </div>

        {/* Hint button */}
        {!answered && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleHint}
            disabled={hintUsed}
            className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border transition-all ${
              hintUsed
                ? 'border-slate-700 text-slate-600 cursor-not-allowed'
                : 'border-yellow-600/50 text-yellow-400 hover:border-yellow-400 hover:bg-yellow-400/10'
            }`}
          >
            💡 {hintUsed ? 'Used' : 'Hint (-50)'}
          </motion.button>
        )}
      </div>

      {/* Hint reveal */}
      <AnimatePresence>
        {showHint && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="flex gap-2 p-3 bg-yellow-500/5 border border-yellow-500/20 rounded-xl">
              <span className="text-lg flex-shrink-0">💡</span>
              <p className="text-sm text-yellow-200/80 leading-relaxed">{quiz.hint}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Options */}
      <div className="grid gap-2">
        {quiz.options.map((opt) => (
          <motion.button
            key={opt.id}
            whileHover={answered ? {} : { x: 4 }}
            whileTap={answered ? {} : { scale: 0.99 }}
            onClick={() => handleSelect(opt)}
            disabled={answered}
            className={`option-btn w-full flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all duration-200 ${getOptionStyle(opt)}`}
          >
            {getIcon(opt)}
            <span className="text-sm leading-relaxed">{opt.text}</span>
          </motion.button>
        ))}
      </div>

      {/* Feedback banner */}
      <AnimatePresence>
        {answered && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            className={`p-4 rounded-xl border flex items-center gap-3 ${
              isCorrect
                ? 'bg-green-500/10 border-green-500/30'
                : 'bg-red-500/10 border-red-500/30'
            }`}
          >
            <span className="text-2xl">{isCorrect ? '🎉' : '💔'}</span>
            <div>
              <p className={`font-semibold text-sm ${isCorrect ? 'text-green-300' : 'text-red-300'}`}>
                {isCorrect ? 'Correct! +100 points' : 'Not quite. -25 points, -1 life'}
              </p>
              {!isCorrect && (
                <p className="text-xs text-slate-400 mt-0.5">
                  The correct answer is highlighted above.
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
