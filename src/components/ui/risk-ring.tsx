import { useEffect, useState } from 'react'

interface RiskRingProps {
  score: number
  size?: number
}

function getRiskColor(score: number): string {
  if (score < 35) return '#10B981'
  if (score < 65) return '#F59E0B'
  return '#EF4444'
}

function getRiskLabel(score: number): string {
  if (score < 35) return 'Low'
  if (score < 65) return 'Medium'
  return 'High'
}

export function RiskRing({ score, size = 120 }: RiskRingProps) {
  const [animatedScore, setAnimatedScore] = useState(0)
  const radius = (size - 16) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (animatedScore / 100) * circumference
  const color = getRiskColor(score)

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedScore(score), 100)
    return () => clearTimeout(timer)
  }, [score])

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#1E3A5F"
            strokeWidth="8"
          />
          {/* Progress circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset 1s ease-out, stroke 0.5s ease' }}
          />
        </svg>
        <div
          className="absolute inset-0 flex flex-col items-center justify-center"
          style={{ color }}
        >
          <span className="text-2xl font-bold">{score}</span>
          <span className="text-xs font-medium">{getRiskLabel(score)}</span>
        </div>
      </div>
      <p className="text-xs text-[#94A3B8]">Risk Score</p>
    </div>
  )
}
