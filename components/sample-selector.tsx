"use client"

import { Button } from "@/components/ui/button"
import { CODE_SAMPLES, type Language } from "@/types"
import { FlaskConical } from "lucide-react"

interface SampleSelectorProps {
  onSelect: (code: string, language: Language) => void
  disabled: boolean
}

export function SampleSelector({ onSelect, disabled }: SampleSelectorProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
      <span className="text-xs text-nowrap text-muted-foreground flex items-center gap-1.5">
        <FlaskConical className="w-3 h-3" />
        Try a sample:
      </span>
      {CODE_SAMPLES.map((sample) => (
        <Button
          key={sample.label}
          variant="outline"
          size="sm"
          disabled={disabled}
          onClick={() => onSelect(sample.code, sample.language)}
          className="text-xs h-7"
          title={sample.description}
        >
          {sample.label}
        </Button>
      ))}
    </div>
  )
}
