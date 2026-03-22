import {
  BarChart, Bar, LineChart, Line, ScatterChart, Scatter,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  ReferenceLine, Cell, Legend,
} from 'recharts';

const TOOLTIP_STYLE = {
  backgroundColor: '#0A0A12',
  border: '1px solid rgba(0, 245, 255, 0.3)',
  borderRadius: '8px',
  color: '#e2e8f0',
  fontFamily: 'Space Grotesk, sans-serif',
  fontSize: '12px',
};

const AXIS_STYLE = {
  fill: '#64748b',
  fontSize: 11,
  fontFamily: 'JetBrains Mono, monospace',
};

function BarViz({ data, config }) {
  const hasTwo = config.yKey2;
  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={data} margin={{ top: 10, right: 20, left: -10, bottom: 30 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
        <XAxis
          dataKey={config.xKey}
          tick={AXIS_STYLE}
          angle={-30}
          textAnchor="end"
          interval={0}
          label={{ value: config.xLabel, position: 'insideBottom', offset: -18, fill: '#64748b', fontSize: 11 }}
        />
        <YAxis
          tick={AXIS_STYLE}
          label={{ value: config.yLabel, angle: -90, position: 'insideLeft', fill: '#64748b', fontSize: 11 }}
        />
        <Tooltip
          contentStyle={TOOLTIP_STYLE}
          cursor={{ fill: 'rgba(0, 245, 255, 0.05)' }}
        />
        {hasTwo && <Legend wrapperStyle={{ color: '#94a3b8', fontSize: 11 }} />}
        <Bar dataKey={config.yKey} fill={config.color} radius={[4, 4, 0, 0]} maxBarSize={40}>
          {data.map((_, i) => (
            <Cell
              key={i}
              fill={config.color}
              fillOpacity={0.8}
            />
          ))}
        </Bar>
        {hasTwo && (
          <Bar dataKey={config.yKey2} fill={config.color2} radius={[4, 4, 0, 0]} maxBarSize={40} fillOpacity={0.5} />
        )}
      </BarChart>
    </ResponsiveContainer>
  );
}

function LineViz({ data, config }) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <LineChart data={data} margin={{ top: 10, right: 20, left: -10, bottom: 30 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
        <XAxis
          dataKey={config.xKey}
          tick={AXIS_STYLE}
          label={{ value: config.xLabel, position: 'insideBottom', offset: -18, fill: '#64748b', fontSize: 11 }}
        />
        <YAxis
          domain={['auto', 'auto']}
          tick={AXIS_STYLE}
          label={{ value: config.yLabel, angle: -90, position: 'insideLeft', fill: '#64748b', fontSize: 11 }}
        />
        <Tooltip
          contentStyle={TOOLTIP_STYLE}
          cursor={{ stroke: 'rgba(0, 245, 255, 0.2)' }}
          labelFormatter={(v) => data[v]?.name || v}
        />
        {config.meanColor && (
          <ReferenceLine y={4.42} stroke={config.meanColor} strokeDasharray="6 3" label={{ value: 'mean', fill: config.meanColor, fontSize: 10 }} />
        )}
        <Line
          type="monotone"
          dataKey={config.yKey}
          stroke={config.color}
          strokeWidth={2}
          dot={{ fill: config.color, strokeWidth: 0, r: 4 }}
          activeDot={{ r: 6, stroke: config.color, strokeWidth: 2 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

function ScatterViz({ data, config }) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <ScatterChart margin={{ top: 10, right: 20, left: -10, bottom: 30 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
        <XAxis
          dataKey={config.xKey}
          type="number"
          domain={['auto', 'auto']}
          tick={AXIS_STYLE}
          label={{ value: config.xLabel, position: 'insideBottom', offset: -18, fill: '#64748b', fontSize: 11 }}
        />
        <YAxis
          dataKey={config.yKey}
          type="number"
          domain={['auto', 'auto']}
          tick={AXIS_STYLE}
          label={{ value: config.yLabel, angle: -90, position: 'insideLeft', fill: '#64748b', fontSize: 11 }}
        />
        <Tooltip
          contentStyle={TOOLTIP_STYLE}
          cursor={{ strokeDasharray: '3 3', stroke: 'rgba(255,255,255,0.1)' }}
          content={({ payload }) => {
            if (!payload?.length) return null;
            const d = payload[0].payload;
            return (
              <div style={TOOLTIP_STYLE} className="p-2">
                <p className="font-semibold">{d.name}</p>
                <p>Calories: {d.calories}</p>
                <p>Rating: {d.rating}</p>
                <p>{d.spicy ? '🌶️ Spicy' : '😌 Mild'}</p>
              </div>
            );
          }}
        />
        <Scatter
          data={data}
          fill={config.color}
          fillOpacity={0.8}
          shape={(props) => {
            const { cx, cy, payload } = props;
            return (
              <circle
                cx={cx}
                cy={cy}
                r={payload.spicy ? 7 : 5}
                fill={payload.spicy ? '#FF006E' : '#00F5FF'}
                fillOpacity={0.8}
                stroke={payload.spicy ? '#FF006E' : '#00F5FF'}
                strokeWidth={1}
                strokeOpacity={0.4}
              />
            );
          }}
        />
      </ScatterChart>
    </ResponsiveContainer>
  );
}

function HeatmapViz({ data, config }) {
  const cols = ['c0', 'c1', 'c2', 'c3'];
  const allVals = data.flatMap(r => cols.map(c => r[c]));
  const vmin = Math.min(...allVals);
  const vmax = Math.max(...allVals);
  const norm = v => (v - vmin) / (vmax - vmin);

  const interpolate = (t) => {
    const r = Math.round(0 + t * 57);
    const g = Math.round(245 - t * 200);
    const b = Math.round(255 - t * 130);
    return `rgb(${r},${g},${b})`;
  };

  return (
    <div className="p-4">
      <div className="text-xs text-slate-400 font-mono mb-3 text-center">
        Reshaped 3×4 Grid — Calorie Heatmap
      </div>
      <div className="grid gap-2">
        {data.map((row, ri) => (
          <div key={ri} className="flex gap-2 items-center">
            <span className="text-xs font-mono text-slate-500 w-12">{row.row}</span>
            {cols.map((col, ci) => (
              <div
                key={ci}
                className="flex-1 h-14 rounded-lg flex flex-col items-center justify-center text-xs font-mono font-bold transition-all hover:scale-105"
                style={{
                  backgroundColor: interpolate(norm(row[col])),
                  color: norm(row[col]) > 0.5 ? '#000' : '#fff',
                  boxShadow: `0 0 10px ${interpolate(norm(row[col]))}40`,
                }}
              >
                <span className="text-xs opacity-60">col{ci}</span>
                <span>{row[col]}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="flex justify-between mt-3 text-xs font-mono text-slate-500">
        <span>Low ({vmin} cal)</span>
        <div className="flex gap-0.5">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="w-4 h-2 rounded" style={{ backgroundColor: interpolate(i / 9) }} />
          ))}
        </div>
        <span>High ({vmax} cal)</span>
      </div>
    </div>
  );
}

export default function LessonChart({ lesson }) {
  const { chartType, chartData, chartConfig } = lesson;

  const ChartWrapper = ({ children }) => (
    <div className="rounded-xl border border-slate-700/50 bg-dark-700/50 overflow-hidden">
      <div className="px-4 py-2 border-b border-slate-700/50 flex items-center justify-between">
        <span className="text-xs font-mono text-slate-400">📊 Interactive Visualization</span>
        <span className="text-xs text-slate-600 font-mono">recharts</span>
      </div>
      <div className="p-2">{children}</div>
    </div>
  );

  if (chartType === 'bar') return <ChartWrapper><BarViz data={chartData} config={chartConfig} /></ChartWrapper>;
  if (chartType === 'line') return <ChartWrapper><LineViz data={chartData} config={chartConfig} /></ChartWrapper>;
  if (chartType === 'scatter') return <ChartWrapper><ScatterViz data={chartData} config={chartConfig} /></ChartWrapper>;
  if (chartType === 'heatmap') return <ChartWrapper><HeatmapViz data={chartData} config={chartConfig} /></ChartWrapper>;

  return null;
}
