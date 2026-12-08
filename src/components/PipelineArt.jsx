// Signature hero graphic: data -> model -> agent -> machine, with flowing links.
const nodes = [
  { x: 50, y: 70, label: 'Data', sub: 'pipelines' },
  { x: 160, y: 40, label: 'Model', sub: 'ML · NLP' },
  { x: 270, y: 70, label: 'Agent', sub: 'LLM + tools' },
  { x: 380, y: 40, label: 'Machine', sub: 'robots · EVs' },
]

export default function PipelineArt() {
  return (
    <svg viewBox="0 0 430 132" className="mt-6 w-full" role="img" aria-label="Data flows into a model, an agent, then a machine">
      <defs>
        <linearGradient id="flow" x1="0" x2="1">
          <stop offset="0" stopColor="rgb(var(--accent))" />
          <stop offset="1" stopColor="rgb(var(--violet))" />
        </linearGradient>
      </defs>
      {nodes.slice(0, -1).map((n, i) => {
        const m = nodes[i + 1]
        const mx = (n.x + m.x) / 2
        return (
          <path
            key={i}
            d={`M${n.x + 22} ${n.y} C ${mx} ${n.y}, ${mx} ${m.y}, ${m.x - 22} ${m.y}`}
            fill="none"
            stroke="url(#flow)"
            strokeWidth="2"
            className="dash-flow"
          />
        )
      })}
      {nodes.map((n, i) => (
        <g key={n.label}>
          <circle cx={n.x} cy={n.y} r="22" fill="rgb(var(--raised))" stroke={i === 3 ? 'rgb(var(--amber))' : 'rgb(var(--accent))'} strokeWidth="1.5" />
          <circle cx={n.x} cy={n.y} r="4" fill={i === 3 ? 'rgb(var(--amber))' : 'rgb(var(--accent))'} />
          <text x={n.x} y={n.y + 40} textAnchor="middle" fontSize="12" fontWeight="600" fill="rgb(var(--ink))" fontFamily="Space Grotesk, sans-serif">
            {n.label}
          </text>
          <text x={n.x} y={n.y + 54} textAnchor="middle" fontSize="9.5" fill="rgb(var(--muted))" fontFamily="JetBrains Mono, monospace">
            {n.sub}
          </text>
        </g>
      ))}
    </svg>
  )
}
