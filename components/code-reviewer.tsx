"use client"

import { useState, useRef, useCallback } from "react"
import { useCompletion } from "@ai-sdk/react"
import { EditorPanel } from "@/components/editor-panel"
import { ReviewPanel } from "@/components/review-panel"
import { Tab, type Language } from "@/types"
import { SampleSelector } from "@/components/sample-selector"
import { cn } from "@/lib/utils"
import { Code2, Sparkles } from "lucide-react"
import { toast } from "sonner"


export function CodeReviewer() {
  const [code, setCode] = useState("")
  const [language, setLanguage] = useState<Language>("typescript")
  const [elapsedMs, setElapsedMs] = useState<number | null>(null)
  const startTimeRef = useRef<number | null>(null)
  const [activeTab, setActiveTab] = useState<Tab>("editor")

  const { completion, complete, isLoading, setCompletion } = useCompletion({
    api: "/api/review",
    onFinish: () => {
      if (startTimeRef.current) {
        setElapsedMs(Date.now() - startTimeRef.current)
      }
    },
    onError: (err) => {
      toast(err.name, {
          description: err.message,
          action: {
            label: "Undo",
            onClick: () => console.log("Undo"),
          },
          
        })


      console.error("Review error name:", err.name)
      console.error("Review error message:", err.message)
      console.error("Review error cause:", err.cause)
      console.error("Review error stack:", err.stack)
    },
  })

  const handleReview = useCallback(() => {
    if (!code.trim() || isLoading) return
    setElapsedMs(null)
    setCompletion("")
    // useCompletion sends { prompt } to the API route automatically
    complete(
      `Please review this ${language} code:\n\n\`\`\`${language}\n${code}\n\`\`\``
    )

    setActiveTab("review")
  }, [code, language, isLoading, complete, setCompletion])

  const handleClear = useCallback(() => {
    setCode("")
    setCompletion("")
    setElapsedMs(null)
  }, [setCompletion])

  const handleSampleSelect = useCallback(
    (sampleCode: string, sampleLang: Language) => {
      setCode(sampleCode)
      setLanguage(sampleLang)
      setCompletion("")
      setElapsedMs(null)
    },
    [setCompletion]
  )

  return (
     <>
      <SampleSelector onSelect={handleSampleSelect} disabled={isLoading} />

      {/* Mobile tab bar — hidden on lg+ */}
      <div className="flex lg:hidden gap-1 rounded-lg bg-muted p-1">
        <button
          onClick={() => setActiveTab("editor")}
          className={cn(
            "flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-all",
            activeTab === "editor"
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Code2 className="h-4 w-4" />
          Editor
        </button>
        <button
          onClick={() => setActiveTab("review")}
          className={cn(
            "flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-all",
            activeTab === "review"
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Sparkles className="h-4 w-4" />
          Review
          {/* Dot indicator when review has content */}
          {completion.length > 0 && activeTab !== "review" && (
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 flex-1 min-h-0 gap-2">
        {/* Left panel — always visible on lg, tab-controlled on mobile */}
        <div className={cn(
          "min-h-0",
          activeTab === "editor" ? "flex flex-col" : "hidden",
          "lg:flex lg:flex-col"   // always shown on desktop
        )}>
          <EditorPanel
            code={code}
            language={language}
            isLoading={isLoading}
            onCodeChange={setCode}
            onLanguageChange={setLanguage}
            onSubmit={handleReview}
            onClear={handleClear}
          />
        </div>

        {/* Right panel */}
        <div className={cn(
          "min-h-0",
          activeTab === "review" ? "flex flex-col" : "hidden",
          "lg:flex lg:flex-col"
        )}>
          <ReviewPanel
            completion={completion}
            isLoading={isLoading}
            elapsedMs={elapsedMs}
          />
        </div>
      </div>
    </>
  )
}
