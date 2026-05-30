"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScoresPanel } from "@/components/scores-panel"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

import { Sparkles, Clock, ChevronUp, ChevronDown } from "lucide-react"
import { Button } from "./ui/button"
import { useState } from "react"


import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"
// Import the Monokai style object
import { xonokai } from "react-syntax-highlighter/dist/esm/styles/prism"


interface ReviewPanelProps {
  completion: string
  isLoading: boolean
  elapsedMs: number | null
}

function EmptyState() {
  return (
    <div className="flex h-full min-h-80 flex-col items-center justify-center gap-3 py-12 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
        <Sparkles className="h-5 w-5 text-primary" />
      </div>
      <div>
        <p className="text-sm font-medium">Ready to review</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Paste code on the left and click Review
        </p>
      </div>
      <div className="mt-2 grid max-w-xs grid-cols-2 gap-2 text-xs text-muted-foreground">
        {[
          "Bugs & logic errors",
          "Security vulnerabilities",
          "Performance issues",
          "Code quality",
        ].map((item) => (
          <div
            key={item}
            className="flex items-center gap-1.5 rounded-md bg-muted/50 px-2.5 py-1.5"
          >
            <span className="h-1 w-1 shrink-0 rounded-full bg-primary/50" />
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}

function StreamingCursor() {
  return (
    <span className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 animate-pulse bg-primary" />
  )
}

export function ReviewPanel({
  completion,
  isLoading,
  elapsedMs,
}: ReviewPanelProps) {
  const hasContent = completion.length > 0
  const [showScores, setShowScores] = useState<boolean>(false)

  return (
    <Card className="flex flex-col flex-1 min-w-0 min-h-0 overflow-hidden">
      <CardHeader className="flex-none border-b px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex w-full items-center gap-2">
            <span className="text-sm font-medium">Review</span>
            {isLoading && (
              <Badge
                variant="secondary"
                className="animate-pulse gap-1 text-xs font-normal"
              >
                <span className="h-1.5 w-1.5 animate-ping rounded-full bg-primary" />
                Streaming...
              </Badge>
            )}
            {hasContent && !isLoading && (
              <div className="flex w-full flex-row items-center justify-between">
                <Badge variant={"outline"} className="text-xs font-normal">
                  Complete
                </Badge>
                <Button
                  variant={showScores ? "default" : "secondary"}
                  size="sm"
                  className="h-8 gap-1"
                  onClick={() => setShowScores(!showScores)}
                >
                  Score
                  {showScores ? (
                    <ChevronUp className="h-3 w-3" />
                  ) : (
                    <ChevronDown className="h-3 w-3" />
                  )}
                </Button>
              </div>
            )}
          </div>
          {elapsedMs !== null && !isLoading && (
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              {(elapsedMs / 1000).toFixed(1)}s
            </span>
          )}
        </div>
      </CardHeader>

      {/* Controlled Flex Body */}
      <CardContent className="flex-1 min-h-0 overflow-y-auto p-4">
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
          
          {showScores && (
            <div className="mb-4 max-h-[35%] flex-none overflow-y-auto">
              <ScoresPanel completion={completion} />
            </div>
          )}

          {/* Scroll container — must be flex-1 + min-h-0 + overflow-y-auto */}
          <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden pr-2">
            {/* prose wrapper is NOT the scroll container */}
            {!completion && !isLoading 
              ? <EmptyState/> 
              : <>
                  <div className="prose dark:prose-invert max-w-none">
                    <ReactMarkdown 
                      remarkPlugins={[remarkGfm]}
                      components={{
                        // Intercept the default 'code' block element rendering
                        code({ node, inline, className, children, ...props }: any) {
                          const match = /language-(\w+)/.exec(className || "")
                          
                          return !inline && match ? (
                            <SyntaxHighlighter
                              {...props}
                              style={xonokai}
                              language={match[1]}
                              PreTag="div"
                              // Merges custom styling with Monokai
                              className="rounded-lg border border-neutral-800 font-mono text-sm my-4 custom-scrollbar"
                              customStyle={{
                                margin: "1rem 0",
                                padding: "1rem",
                                background: "#272822", // Clean Monokai background override
                                fontFamily: "var(--font-mono), monospace",
                              }}
                            >
                              {String(children).replace(/\n$/, "")}
                            </SyntaxHighlighter>
                          ) : (
                            // Inline snippets (e.g. `const x = 1`)
                            <code 
                              className="rounded bg-neutral-200 dark:bg-neutral-800 px-1.5 py-0.5 font-mono text-sm border border-border" 
                              {...props}
                            >
                              {children}
                            </code>
                          )
                        }
                      }}
                    >
                      {completion}
                    </ReactMarkdown>
                  </div>
                  {isLoading && <StreamingCursor />}
                </>
              
            }
            
          </div>

        </div>
      </CardContent>
    </Card>
  )
}
 

// <div className="relative flex flex-1 flex-col min-h-0 overflow-hidden">
//   {/* Scores panel wrapper with explicit boundary controls if activated */}
//   {showScores && (
//     <div className="flex-none mb-4 max-h-[35%] overflow-y-auto">
//       <ScoresPanel completion={completion} />
//     </div>
//   )}
  
//   {/* Markdown Scroll Container */}
//   <div className="flex-1 overflow-y-auto overflow-x-hidden pr-2 prose dark:invert-prose">
//     <ReactMarkdown remarkPlugins={[remarkGfm]}>
//       {completion}
//     </ReactMarkdown>
//     {isLoading && <StreamingCursor />}
//   </div>
// </div>