const nodes = [
  { id: 0, x: 15, y: 20, r: 0.9, type: 'main' },
  { id: 1, x: 35, y: 10, r: 0.6, type: 'mid' },
  { id: 2, x: 55, y: 25, r: 0.9, type: 'main' },
  { id: 3, x: 75, y: 15, r: 0.55, type: 'small' },
  { id: 4, x: 85, y: 35, r: 0.7, type: 'mid' },
  { id: 5, x: 20, y: 50, r: 0.7, type: 'mid' },
  { id: 6, x: 40, y: 60, r: 0.55, type: 'small' },
  { id: 7, x: 65, y: 55, r: 0.9, type: 'main' },
  { id: 8, x: 80, y: 65, r: 0.6, type: 'mid' },
  { id: 9, x: 10, y: 75, r: 0.55, type: 'small' },
  { id: 10, x: 30, y: 80, r: 0.7, type: 'mid' },
  { id: 11, x: 50, y: 85, r: 0.55, type: 'small' },
  { id: 12, x: 70, y: 80, r: 0.8, type: 'main' },
  { id: 13, x: 90, y: 75, r: 0.55, type: 'small' },
  { id: 14, x: 5, y: 45, r: 0.45, type: 'small' },
  { id: 15, x: 95, y: 50, r: 0.45, type: 'small' },
  { id: 16, x: 45, y: 40, r: 0.55, type: 'small' },
]

const edges = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 2], [2, 7],
  [7, 8], [4, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [7, 12], [12, 13], [8, 13],
  [14, 5], [4, 15], [2, 16], [16, 6],
]

// Decorative network drawn behind the hero and the closing call to action.
export default function GraphBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <svg
        className="w-full h-full opacity-40"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        {edges.map(([a, b], i) => {
          const na = nodes[a]
          const nb = nodes[b]
          const delay = (i * 0.3) % 4
          return (
            <line
              key={`edge-${i}`}
              x1={na.x}
              y1={na.y}
              x2={nb.x}
              y2={nb.y}
              stroke="#1A7FAD"
              strokeWidth="0.12"
              strokeDasharray="1.2 0.9"
              opacity="0.7"
              style={{ animation: `edgeDash ${24 + (i % 3) * 6}s linear ${delay}s infinite` }}
            />
          )
        })}

        {nodes.map((node) => {
          const isHub = node.type === 'hub'
          const delay = (node.id * 0.4) % 3
          return (
            <g key={`node-${node.id}`}>
              {isHub && <circle cx={node.x} cy={node.y} r={node.r * 2.6} fill="#00C2CB" opacity="0.08" />}
              <circle
                cx={node.x}
                cy={node.y}
                r={node.r}
                fill={isHub ? '#00C2CB' : '#1A7FAD'}
                style={{ animation: `nodePulse ${4 + (node.id % 3)}s ease-in-out ${delay}s infinite` }}
              />
              {isHub && <circle cx={node.x} cy={node.y} r={node.r * 0.4} fill="#0D1F3C" />}
            </g>
          )
        })}
      </svg>

      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 60% 40%, rgba(0,194,203,0.05) 0%, transparent 65%), radial-gradient(ellipse at 20% 70%, rgba(26,127,173,0.06) 0%, transparent 50%)',
        }}
      />
    </div>
  )
}
