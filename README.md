# AI Augmentation Workshop Repo

Hands-on TypeScript monorepo for an AI augmentation workshop focused on:
- repository structure for AI-assisted development
- code understanding
- test generation
- CLI vs IDE workflows

## Prerequisites

- **Node.js 20+** — check with `node -v`
- **npm 10+** — check with `npm -v`
- An AI coding assistant (GitHub Copilot, Claude Code, Cursor, JetBrains AI, or similar)

## Quick start

```bash
# Install dependencies
npm install

# Verify tests pass (expect 5 passing tests)
npm run test

# Start the API server
npm run dev
# → http://localhost:3000/health should return { "ok": true }
```

## Available commands

| Command | Description |
|---------|-------------|
| `npm install` | Install all dependencies |
| `npm run dev` | Start the Express API server on port 3000 |
| `npm run test` | Run all tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run typecheck` | Run the TypeScript type checker |

## Workshop design

The repo is intentionally split into business-style domains so participants can work on realistic tasks instead of isolated toy examples.

## Structure

- `apps/api` - simple Express API for a business application
- `packages/domain` - shared domain logic and models
- `packages/shared` - shared helpers and utilities
- `exercises/01-code-understanding` - trace flows and explain legacy code
- `exercises/02-repository-structure` - restructure and feature placement exercises
- `exercises/03-test-generation` - generate and improve tests
- `exercises/04-cli-vs-ide` - compare local inline edits vs repo-wide agent work
- `solutions` - facilitator reference notes and expected outcomes

## Suggested flow

1. Start with `exercises/01-code-understanding`
2. Continue with `exercises/02-repository-structure`
3. Move to `exercises/03-test-generation`
4. Finish with `exercises/04-cli-vs-ide`

## Recovery

If your changes break the project during an exercise, reset to the original state:

```bash
# Discard all local changes
git checkout .

# Or stash changes to review later
git stash
```

## Notes for facilitators

- The codebase is intentionally mixed in quality.
- Some areas are well-structured and some are deliberately messy.
- The exercises are written so they can be done with GitHub Copilot, Claude Code, OpenAI Codex, Cursor, JetBrains AI, or similar tools.
