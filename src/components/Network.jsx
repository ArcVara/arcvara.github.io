import { useEffect, useRef } from 'react'
import { prefersStill, useSite } from '../site'

const POINTS = [[15, 20, .9], [35, 10, .6], [55, 25, .9], [75, 15, .55], [85, 35, .7], [20, 50, .7], [40, 60, .55], [65, 55, .9], [80, 65, .6], [10, 75, .55], [30, 80, .7], [50, 85, .55], [70, 80, .8], [90, 75, .55], [5, 45, .45], [95, 50, .45], [45, 40, .55]]
const LINES = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 2], [2, 7], [7, 8], [4, 8], [5, 9], [9, 10], [10, 11], [11, 12], [7, 12], [12, 13], [8, 13], [14, 5], [4, 15], [2, 16], [16, 6]]

// The moving network behind every page, with signals that travel along its lines.
export default function Network() {
  const { moving } = useSite()
  const svg = useRef(null)
  const signals = !prefersStill()

  useEffect(() => {
    if (moving) svg.current.unpauseAnimations()
    else svg.current.pauseAnimations()
  }, [moving])

  return (
    <div className="net" aria-hidden="true">
      <svg ref={svg} viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
        {LINES.map(([a, b], i) => (
          <line
            key={i}
            x1={POINTS[a][0]} y1={POINTS[a][1]} x2={POINTS[b][0]} y2={POINTS[b][1]}
            style={{ animationDuration: `${24 + (i % 3) * 6}s` }}
          />
        ))}
        {POINTS.map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} style={{ animationDelay: `${-((i * .4) % 3)}s` }} />
        ))}
        {signals && LINES.filter((_, i) => i % 2 === 0).map(([a, b], i) => (
          <circle key={i} className="net-signal" r=".32">
            <animateMotion
              dur={`${5 + (i % 4) * 1.6}s`}
              begin={`${-i * .7}s`}
              repeatCount="indefinite"
              path={`M${POINTS[a][0]} ${POINTS[a][1]}L${POINTS[b][0]} ${POINTS[b][1]}`}
            />
          </circle>
        ))}
      </svg>
    </div>
  )
}
