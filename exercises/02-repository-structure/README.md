# Exercise 02 - Repository Structure

## Goal

Experience how improving code organization and module boundaries directly affects the quality of AI-generated suggestions. Better structure leads to more reliable outputs and enables larger, safer refactoring.

## Context

The repo has intentionally inconsistent structure. The `orders` module follows a clean pattern; `customers`, `payments`, and `legacy` do not. The team now wants to add a `returns` feature. Use AI to place it correctly and observe how the structure shapes what AI suggests.

## Tasks

### Beginner

Explore the existing structure, understand the pattern, and use AI to extend it.

1. Browse `apps/api/src/modules` and list what files each module contains.
2. Ask the AI to compare the `orders` module with `legacy/orderProcessor.ts` — what makes one easier to navigate than the other?
3. Ask the AI where a new `returns` feature should live and what files it would need.
4. Use AI to generate the `returns` module following the same convention as `orders`:
   - `returns.types.ts`
   - `returns.repository.ts`
   - `returns.service.ts`
   - `returns.router.ts`
5. Add a short `README.md` inside the module that describes its responsibility.
6. Register the new router in `apps/api/src/server.ts`.

Suggested prompt:

```text
Review this repository structure and add a new returns module following the same conventions as the orders module. Keep responsibilities separated by router, service, repository, and types. Add a module README describing what the module owns.
```

### Experienced

Go further: identify what is inconsistent across the whole repository, define a shared convention, and verify that cleaner structure produces better AI output.

1. Ask the AI to audit all modules under `apps/api/src/modules` and identify structural inconsistencies.
2. Ask it to propose a shared module convention that would work for 10+ business areas.
3. Write a short `ARCHITECTURE.md` at the repo root capturing the agreed convention.
4. Generate module-level `README.md` files for `orders`, `payments`, and `customers` using the convention.
5. Ask the AI to bring `payments` and `customers` into full compliance with the convention (adding service, repository, and types files where missing).
6. After applying the changes, prompt AI to add a new feature again. Compare the quality of its output before and after the cleanup.

Suggested prompt:

```text
Audit all modules in this repository for structural inconsistencies. Define a shared module convention and apply it consistently across orders, payments, and customers. Produce a short ARCHITECTURE.md that documents the convention.
```

## Debrief questions
- What repository patterns gave the AI the best results?
- Where did the AI guess incorrectly or place things in the wrong location?
- Did the structure change improve AI suggestions? How could you tell?
