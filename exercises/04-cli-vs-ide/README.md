# Exercise 04 - CLI vs IDE

## Goal

Perform the same task using both IDE-based AI and a CLI or chat-based AI tool. Understand when each approach is the right choice based on the scope and nature of the change.

## Scenario

The team wants consistent structured logging in all service-layer methods. The shared logger utility is already available at `packages/shared/src/logger.ts`.

## Tasks

### Beginner

Try both tools on a small, focused task. Notice what each one makes easy or difficult.

**Part A — IDE**
1. Open `apps/api/src/modules/orders/orders.service.ts` in your editor.
2. Use your IDE's inline AI assistant to add a `logger.info` call at the start of `listOrders`.
3. Review the suggestion before accepting it — does it import the logger correctly?
4. Accept or adjust the suggestion, then run `npm run typecheck` to verify.

Suggested inline prompt:
```text
Add a logger.info call at the start of this method using the shared logger from packages/shared/src/logger.ts.
```

**Part B — CLI or chat**
1. Switch to a CLI agent or chat interface.
2. Ask it to add logging to all three methods in `orders.service.ts` at once.
3. Review the full diff before applying it.
4. Run `npm run test` to confirm nothing broke.

Suggested prompt:
```text
Add structured logging to all methods in apps/api/src/modules/orders/orders.service.ts using the shared logger utility at packages/shared/src/logger.ts. Keep behavior unchanged.
```

**Reflect:** Which felt faster? Which gave you more confidence in the result?

### Experienced

Repeat the same task at a larger scope. Evaluate consistency, tradeoffs, and when each tool is the better choice.

**Part A — IDE**
1. Use inline AI in your editor to add logging to every method across all three service files: `orders.service.ts`, `payments.service.ts`, `customers.service.ts`.
2. Handle each file individually and note how many interactions it takes.
3. After each file, run `npm run typecheck`.

**Part B — CLI or chat**
1. Reset the files to their original state (`git checkout .` or `git stash`).
2. Use a CLI agent or chat to add consistent logging across all three service files in a single prompt.
3. Ask the agent to summarize which files it changed and what pattern it applied.
4. Review the diff across all three files — is the logging consistent in style and placement?
5. Run `npm run test` and `npm run typecheck`.

Suggested prompt:
```text
Scan this repository and add consistent structured logging to all methods in all service-layer files using the shared logger at packages/shared/src/logger.ts. Keep behavior unchanged, avoid duplicate logs, and summarize every file you modified.
```

**Reflect:** Write two or three sentences describing when you would choose the IDE approach and when you would choose the CLI approach. What was the deciding factor?

## Debrief questions
- What was faster in the IDE?
- What was safer or more consistent with the CLI?
- Which changes clearly benefited from whole-repository context?
- What would you do differently if the codebase had 20 service files instead of 3?
