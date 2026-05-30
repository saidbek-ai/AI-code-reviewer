import { Header } from "@/components/header";
import { CodeReviewer } from "@/components/code-reviewer";

export default function Home() {
  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <Header />
      <main className="flex-1 w-full overflow-hidden">
        <CodeReviewer />
      </main>
    </div>
  );
}
