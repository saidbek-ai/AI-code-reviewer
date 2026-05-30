export type Language =
  | "typescript"
  | "javascript"
  | "python"
  | "go"
  | "rust"
  | "java"
  | "cpp"
  | "csharp"
  | "php"
  | "ruby"
  | "swift"
  | "kotlin"
  | "sql"

export interface LanguageOption {
  value: Language
  label: string
  extension: string
}

export interface ReviewSeverity {
  level: "critical" | "warning" | "info" | "good"
  label: string
  color: string
}

export interface CodeSample {
  label: string
  language: Language
  code: string
  description: string
}

export type Tab = "editor" | "review" 

export const LANGUAGES: LanguageOption[] = [
  { value: "typescript", label: "TypeScript", extension: "ts" },
  { value: "javascript", label: "JavaScript", extension: "js" },
  { value: "python", label: "Python", extension: "py" },
  { value: "go", label: "Go", extension: "go" },
  { value: "rust", label: "Rust", extension: "rs" },
  { value: "java", label: "Java", extension: "java" },
  { value: "cpp", label: "C++", extension: "cpp" },
  { value: "csharp", label: "C#", extension: "cs" },
  { value: "php", label: "PHP", extension: "php" },
  { value: "ruby", label: "Ruby", extension: "rb" },
  { value: "swift", label: "Swift", extension: "swift" },
  { value: "kotlin", label: "Kotlin", extension: "kt" },
  { value: "sql", label: "SQL", extension: "sql" },
]

export const CODE_SAMPLES: CodeSample[] = [
  {
    label: "SQL Injection",
    language: "javascript",
    description: "Classic SQL injection vulnerability",
    code: `// ⚠️ Vulnerable: Direct string concatenation
async function getUser(req, res) {
  const { id } = req.params;
  
  // NEVER do this - SQL injection risk!
  const query = "SELECT * FROM users WHERE id = " + id;
  
  const user = await db.query(query);
  
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  
  // Also exposing sensitive fields
  res.json(user);
}`,
  },
  {
    label: "O(n²) Algorithm",
    language: "typescript",
    description: "Nested loops causing performance issues",
    code: `// Finding duplicates with O(n²) complexity
function findDuplicates(arr: number[]): number[] {
  const duplicates: number[] = [];
  
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j]) {
        if (!duplicates.includes(arr[i])) {
          duplicates.push(arr[i]);
        }
      }
    }
  }
  
  return duplicates;
}

// Called with large arrays frequently
const result = findDuplicates(largeDataset);`,
  },
  {
    label: "Memory Leak",
    language: "typescript",
    description: "React component with memory leak",
    code: `import { useState, useEffect } from 'react';

function DataPoller({ userId }: { userId: string }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    // Missing cleanup - this leaks memory!
    const interval = setInterval(async () => {
      const res = await fetch(\`/api/users/\${userId}\`);
      const json = await res.json();
      setData(json);
    }, 1000);
    
    // No return cleanup function
  }, [userId]);

  return <div>{JSON.stringify(data)}</div>;
}`,
  },
  {
    label: "Auth Bug",
    language: "typescript",
    description: "Broken authentication logic",
    code: `interface User {
  id: string;
  role: 'admin' | 'user' | 'guest';
  isVerified: boolean;
}

function canAccessDashboard(user: User | null): boolean {
  // Bug: loose equality and wrong logic
  if (user == null) return false;
  
  // This is wrong - should use && not ||
  if (user.role === 'admin' || user.isVerified === false) {
    return true;
  }
  
  return false;
}

// Also missing: rate limiting, session validation`,
  },
]
