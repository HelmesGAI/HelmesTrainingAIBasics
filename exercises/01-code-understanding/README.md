# Exercise 01 - Code Understanding & Navigation

## Goal

Use AI to move from a quick explanation to a full understanding of execution flow and dependencies. Experience how AI speeds up code comprehension — and practice validating what it tells you.

## Target file

`apps/api/src/modules/legacy/orderProcessor.ts`

## Tasks

### Beginner

Start by building a mental model of what the code does, with AI as your guide.

1. Open `apps/api/src/modules/legacy/orderProcessor.ts` and read it once without AI.
2. Ask the AI to explain the file in plain English for a developer who just joined the team.
3. Ask it to describe the order lifecycle step by step — what happens in each phase.
4. Ask it to list every external dependency and explain what each one likely does.
5. Pick one claim the AI made and verify it by reading the code yourself. Did it get it right?

Suggested prompt:

```text
Explain this file in simple terms for a developer who just joined the team. Describe the workflow step by step and identify all external dependencies and what each one likely does.
```

### Experienced

Go beyond explanation. Trace the execution in detail, challenge the AI's output, and think about what the code hides.

1. Ask the AI to identify code smells, hidden assumptions, and side effects.
2. Ask it which parts of the function would be hardest to unit test and why.
3. Ask for a sequence diagram of the full workflow in Mermaid or plain text.
4. Ask it what could go wrong if `repo.save` fails after the email has already been sent.
5. Ask it to propose a refactoring plan that separates concerns into smaller, testable units.
6. Implement one of the smaller units it suggests and verify it behaves correctly.

Suggested prompt:

```text
Analyze this workflow for maintainability and testability. Identify code smells, hidden assumptions, and side effects. Produce a sequence diagram and propose a refactoring plan with smaller, testable units.
```

## Expected observations
- too many responsibilities in one function
- weak typing (`any`) on all external dependencies
- side effects (email, audit log) interleaved with state transitions
- no recovery path if a step fails partway through
- difficult to unit test without mocking all five dependencies
