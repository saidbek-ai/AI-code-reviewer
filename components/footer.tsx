import React from 'react'

const Footer = () => {
  return (
      <footer className=" flex-none pb-2 text-center text-xs text-muted-foreground">

        Created by <a
          href="https://www.saidbek.dev"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 transition-colors hover:text-foreground"
        >
          Saidbek Khudayberdiev
        </a>{" "} 

        <div className="hidden md:inline">
          | Powered by{" "}
        <a
          href="https://sdk.vercel.ai"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 transition-colors hover:text-foreground"
        >
          Vercel AI SDK
        </a>{" "}
        ·{" "}
        <a
          href="https://aistudio.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 transition-colors hover:text-foreground"
        >
          Google Gemini
        </a>
        </div>
        
      </footer>
  )
}

export default Footer