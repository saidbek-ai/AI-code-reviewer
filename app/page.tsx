import { CodeReviewer } from "@/components/code-reviewer"
import Footer from "@/components/footer"
import { Header } from "@/components/header"
import { Toaster } from "@/components/ui/sonner"


export default function DualPanel() {
  return (
    <div className="flex justify-center items-center h-screen bg-muted/40 p-2 gap-2 ">

      <div className="flex flex-col h-full w-full gap-2 max-w-7xl mx-auto">
        {/* Main Header  */}
        <Header/>

        {/* Panel row — this is the critical container */}
        <CodeReviewer/>

        {/* App Footer */}
        <Footer/>
      </div>

      <Toaster/>
    </div>
  )
}