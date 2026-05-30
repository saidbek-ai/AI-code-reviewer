"use client"

import { useRef } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { LANGUAGES, Tab, type Language } from "@/types"
import { Loader2, Play, RotateCcw, Copy, Check } from "lucide-react"
import { useState } from "react"

interface EditorPanelProps {
  code: string
  language: Language
  isLoading: boolean
  onCodeChange: (code: string) => void
  onLanguageChange: (lang: Language) => void
  onSubmit: () => void
  onClear: () => void
}

export function EditorPanel({
  code,
  language,
  isLoading,
  onCodeChange,
  onLanguageChange,
  onSubmit,
  onClear,
}: EditorPanelProps) {
  const [copied, setCopied] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const lineCount = code.split("\n").length
  const charCount = code.length

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Handle Tab key in textarea
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Tab") {
      e.preventDefault()
      const start = e.currentTarget.selectionStart
      const end = e.currentTarget.selectionEnd
      const newCode = code.substring(0, start) + "  " + code.substring(end)
      onCodeChange(newCode)
      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = start + 2
          textareaRef.current.selectionEnd = start + 2
        }
      }, 0)
    }
    // Cmd/Ctrl + Enter to submit
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      onSubmit()
    }
  }

  return (
    <Card className="flex flex-col flex-1 min-w-0 min-h-0 overflow-hidden">
    <CardHeader className="flex-none border-b px-4 py-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Select
            value={language}
            onValueChange={(v) => onLanguageChange(v as Language)}
          >
            <SelectTrigger className="h-8 w-36 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {LANGUAGES.map((l) => (
                <SelectItem key={l.value} value={l.value} className="text-xs">
                  {l.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {code && (
            <Badge
              variant="outline"
              className="hidden text-xs font-normal sm:flex"
            >
              {lineCount} lines · {charCount} chars
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-1.5">
          {code && (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={handleCopy}
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-green-500" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </Button>
          )}
          {code && (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={onClear}
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>
      </div>
    </CardHeader>
    <CardContent className="flex-1 min-h-0 overflow-y-auto p-4 flex flex-col gap-3">
     <div className="relative flex-1 overflow-hidden rounded-lg border bg-muted/30">
        <textarea
          ref={textareaRef}
          value={code}
          onChange={(e) => onCodeChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={`// Paste your ${LANGUAGES.find((l) => l.value === language)?.label ?? "code"} here...\n// Press Cmd/Ctrl+Enter to review`}
          className="code-textarea min-h-90 w-full resize-none bg-transparent p-4 font-mono text-sm leading-relaxed text-foreground placeholder:text-muted-foreground/50 focus:outline-none"
          spellCheck={false}
          autoCapitalize="none"
          autoComplete="off"
          autoCorrect="off"
        />
      </div>

      <Button
        onClick={onSubmit}
        disabled={isLoading || !code.trim()}
        className="w-full gap-2 -mb-2"
        size="default"
      >
        {isLoading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Reviewing with Gemini...
          </>
        ) : (
          <>
            <Play className="h-4 w-4" />
            Review Code
          </>
        )}
      </Button>
    </CardContent>
  </Card>
  )
}
