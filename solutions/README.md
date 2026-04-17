# Facilitator Notes

## Exercise 01
Expected observations:
- `orderProcessor.ts` mixes orchestration, state mutation, integrations, and logging
- the function is a good candidate for extraction into smaller steps

## Exercise 02
Expected outcome:
- participants create a `returns` module using the same structure as `orders`
- participants notice that predictable names and folder layout improve AI consistency

## Exercise 03
Expected test topics:
- premium, vip, and default discount branches
- zero and negative price discussions
- cancel existing order
- fail when order does not exist
- fail when order is already shipped

## Exercise 04
Expected comparison:
- IDE is faster for focused single-file edits
- CLI is stronger for repository-wide consistency and change reporting
