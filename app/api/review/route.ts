import { streamText } from "ai";
import { google } from "@ai-sdk/google";
import { NextRequest } from "next/server";

export const runtime = "edge";

const SYSTEM_PROMPT = `You are a senior software engineer and code reviewer with 15+ years of experience across multiple languages and paradigms. Your reviews are precise, educational, and actionable.

When reviewing code, analyze it for:
1. **Bugs & Logic Errors** — off-by-one errors, null/undefined handling, incorrect conditions, race conditions
2. **Security Vulnerabilities** — injection attacks, auth flaws, exposed secrets, insecure defaults, XSS, CSRF
3. **Performance Issues** — O(n²)+ algorithms, memory leaks, unnecessary re-renders, missing memoization, N+1 queries
4. **Code Quality** — naming, readability, single responsibility, DRY violations, dead code
5. **Error Handling** — missing try/catch, unhandled promise rejections, poor error messages
6. **Best Practices** — language-specific idioms, modern patterns, type safety

Format your response using this EXACT structure with markdown:

## Overview
A 2-3 sentence executive summary of the code quality and main concerns.

## Issues Found

### 🔴 Critical
List critical bugs and security issues. Each item should explain: what the problem is, why it's dangerous, and show a fix with a code block.

### 🟡 Warnings  
List performance issues and bad practices. Explain impact and show improved version.

### 🔵 Suggestions
List style improvements and minor refactors. Keep these concise.

## ✅ What's Good
Briefly mention 1-3 things done well (if any).

## Refactored Example
Provide a corrected version of the key problem areas with inline comments explaining changes.

## Score
Rate the code 1-10 across these dimensions (be honest and calibrated):
- **Security**: X/10
- **Performance**: X/10  
- **Readability**: X/10
- **Overall**: X/10`;
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { prompt } = body;

    // console.log("✅ API route hit, prompt length:", prompt?.length);

    if (!prompt || typeof prompt !== "string") {
      console.log("❌ Missing or invalid prompt");
      return new Response("Missing prompt", { status: 400 });
    }

    if (prompt.length > 50000) {
      console.error("❌ Prompt too large");
      return new Response("Code too large (max 50k chars)", { status: 413 });
    }

    const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
    // console.log(
    //   "🔑 API key present:",
    //   !!apiKey,
    //   "| starts with:",
    //   apiKey?.slice(0, 8),
    // );

    const result = await streamText({
      model: google("gemini-2.5-flash"),
      system: SYSTEM_PROMPT,
      prompt,
    });

    // FIX: Removed 'result' from the log to prevent stream corruption
    // console.log("✅ Stream initialized successfully");

    return result.toUIMessageStreamResponse();
  } catch (err: unknown) {
    const error = err as Error;
    // console.error("❌ API route error:", error.message);
    // FIX: Pass the error object directly instead of JSON.stringify
    // console.error("❌ Full error details:", err);

    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
