"use client"

import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

interface ScoreCardProps {
  label: string
  score: number
}

function ScoreCard({ label, score }: ScoreCardProps) {
  const color =
    score >= 8
      ? "text-green-600 dark:text-green-400"
      : score >= 5
        ? "text-yellow-600 dark:text-yellow-400"
        : "text-red-600 dark:text-red-400"

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span className={cn("text-xs font-semibold tabular-nums", color)}>
          {score}/10
        </span>
      </div>
      <Progress
        value={score * 10}
        className={cn(
          "h-1",
          score >= 8
            ? "[&>div]:bg-green-500"
            : score >= 5
              ? "[&>div]:bg-yellow-500"
              : "[&>div]:bg-red-500"
        )}
      />
    </div>
  )
}

interface ScoresPanelProps {
  completion: string
}

export function ScoresPanel({ completion }: ScoresPanelProps) {
  // Parse scores from markdown: "**Security**: 3/10"
  const parseScore = (label: string): number | null => {
    const regex = new RegExp(
      `\\*\\*${label}\\*\\*[:\\s]+(\\d+)(?:\\.\\d+)?\\s*/\\s*10`,
      "i"
    )
    const match = completion.match(regex)
    return match ? Math.min(10, Math.max(0, parseInt(match[1]))) : null
  }

  const security = parseScore("Security")
  const performance = parseScore("Performance")
  const readability = parseScore("Readability")
  const overall = parseScore("Overall")

  if (!security && !performance && !readability && !overall) return null

  return (
    <div className="border rounded-lg p-4 space-y-3 bg-card">
      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
        Score
      </p>
      <div className="grid grid-cols-2 gap-3">
        {security !== null && <ScoreCard label="Security" score={security} />}
        {performance !== null && <ScoreCard label="Performance" score={performance} />}
        {readability !== null && <ScoreCard label="Readability" score={readability} />}
        {overall !== null && <ScoreCard label="Overall" score={overall} />}
      </div>
    </div>
  )
}
