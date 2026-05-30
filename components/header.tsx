import { Badge } from "@/components/ui/badge"
import { Sparkles, Zap } from "lucide-react"
import { Separator } from "@/components/ui/separator"

export function Header() {
  return (
    <header className="border- rounded-2xl bg-white backdrop-blur-sm sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-primary-foreground">
            <Sparkles className="w-4 h-4" />
          </div>
          <div className="hidden md:flex items-center gap-2 ">
            <span className="font-semibold text-sm tracking-tight">CodeReview</span>
            <span className="text-muted-foreground text-sm font-light">AI</span>
          </div>
          <Separator orientation="vertical" className="h-4" />
          <Badge variant="secondary" className="text-xs gap-1 font-normal">
            <Zap className="w-3 h-3" />
            Gemini 2.0 Flash
          </Badge>
        </div>

        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="hidden sm:block">Vercel AI SDK · Next.js 15 · shadcn/ui</span>
          <Badge variant="outline" className="text-xs font-normal">
            Free tier
          </Badge>
        </div>
      </div>
    </header>
  )
}
