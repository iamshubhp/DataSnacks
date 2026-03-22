import { useState } from 'react';
import { motion } from 'framer-motion';

function tokenize(line) {
  // Simple tokenizer for Python-like code
  const parts = [];
  let remaining = line;

  // Handle comments
  const commentIdx = remaining.indexOf('#');
  if (commentIdx !== -1) {
    const before = remaining.slice(0, commentIdx);
    const comment = remaining.slice(commentIdx);
    if (before) parts.push(...tokenize(before));
    parts.push({ type: 'comment', text: comment });
    return parts;
  }

  // Keywords
  const keywords = ['import', 'from', 'as', 'print', 'True', 'False', 'None', 'np', 'pd', 'return', 'def', 'class', 'if', 'else', 'for', 'in', 'and', 'or', 'not'];
  // Functions
  const functions = ['array', 'mean', 'sum', 'min', 'max', 'std', 'reshape', 'DataFrame', 'Series', 'groupby', 'agg', 'fillna', 'dropna', 'isnull', 'merge', 'round', 'sort_values', 'describe', 'head', 'idxmax', 'filter'];

  const tokens = remaining.match(/(".*?"|'.*?'|\b\w+\b|[^\w\s]|\s+)/g) || [];

  tokens.forEach(token => {
    if (/^['"]/.test(token)) {
      parts.push({ type: 'string', text: token });
    } else if (/^\d+\.?\d*$/.test(token)) {
      parts.push({ type: 'number', text: token });
    } else if (keywords.includes(token)) {
      parts.push({ type: 'keyword', text: token });
    } else if (functions.includes(token)) {
      parts.push({ type: 'function', text: token });
    } else if (['+', '-', '*', '/', '=', '>', '<', '!', '&', '|', '%', '@'].includes(token)) {
      parts.push({ type: 'operator', text: token });
    } else {
      parts.push({ type: 'variable', text: token });
    }
  });

  return parts;
}

function CodeLine({ line, lineNum }) {
  const tokens = tokenize(line);
  return (
    <div className="flex">
      <span className="select-none w-8 text-right pr-3 text-slate-600 text-xs leading-6 flex-shrink-0">
        {lineNum}
      </span>
      <span className="flex-1">
        {tokens.map((token, i) => (
          <span key={i} className={`token-${token.type}`}>{token.text}</span>
        ))}
      </span>
    </div>
  );
}

export default function CodeBlock({ code, output }) {
  const [copied, setCopied] = useState(false);
  const [showOutput, setShowOutput] = useState(true);

  const lines = code.trim().split('\n');

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="space-y-3">
      {/* Code area */}
      <div className="code-block relative group">
        {/* Header bar */}
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-700/50">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/70" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
            <div className="w-3 h-3 rounded-full bg-green-500/70" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-mono">python</span>
            <button
              onClick={handleCopy}
              className="text-xs text-slate-400 hover:text-neon-blue transition-colors px-2 py-0.5 rounded border border-slate-700 hover:border-neon-blue/50"
            >
              {copied ? '✓ Copied' : 'Copy'}
            </button>
          </div>
        </div>

        {/* Code lines */}
        <div className="font-mono text-sm leading-6">
          {lines.map((line, i) => (
            <CodeLine key={i} line={line} lineNum={i + 1} />
          ))}
        </div>
      </div>

      {/* Output section */}
      {output && (
        <div className="rounded-xl border border-slate-700/50 overflow-hidden">
          <button
            onClick={() => setShowOutput(s => !s)}
            className="w-full flex items-center justify-between px-4 py-2 bg-dark-700 hover:bg-dark-600 transition-colors"
          >
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-slate-400">▶</span>
              <span className="text-xs font-mono text-slate-400">Output</span>
            </div>
            <motion.span
              animate={{ rotate: showOutput ? 0 : 180 }}
              className="text-slate-500 text-xs"
            >
              ▼
            </motion.span>
          </button>

          <motion.div
            initial={false}
            animate={{ height: showOutput ? 'auto' : 0, opacity: showOutput ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <pre className="px-4 py-3 bg-dark-800 text-sm font-mono text-slate-300 leading-6 overflow-x-auto">
              <span className="token-output">{output.trim()}</span>
            </pre>
          </motion.div>
        </div>
      )}
    </div>
  );
}
