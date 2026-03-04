# Project-Specific Agent Instructions
<!-- This file is loaded as the AI agent's system instruction. Keep it concise. -->

**Project:** Passy
**Version:** 1.0.0

---

## Project Context

Passy is an AI-driven baby shower planning ecosystem built with Next.js, Supabase, and Gemini AI.

---

## Project-Specific Rules

### 1. Tech Stack

- Framework: Next.js (App Router), Capacitor
- Language: TypeScript
- Database: Supabase (PostgreSQL)

### 2. Architecture Patterns

- Glassmorphism UI with Tailwind CSS.
- AI orchestration using Supabase Edge Functions to call Gemini models.

### 3. File & Directory Conventions

- Source: `passy/` (Next.js web layer)
- Specs: `specs/` (System architecture and plans)

### 4. Critical Conventions (RESOURCE PROTECTION)

- **NEVER** use raw bash commands like `dir /s`, `ls -R`, `find`, or `tree` to explore directories. These bypass `.gitignore` and WILL crash the context window by ingesting `node_modules`.
- **ALWAYS** use the built-in `list_directory` tool for file discovery.
- **ALWAYS** explicitly ignore `node_modules`, `.next`, and `.git` directories in any context gathering.

---

## Common Workflows

- Spec Execution: Read specs from `specs/`, execute in `passy/`.
