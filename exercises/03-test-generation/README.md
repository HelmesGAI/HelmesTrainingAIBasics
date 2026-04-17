# Exercise 03 - Test Generation

## Goal

Start with business logic that has no tests and use AI to build a test suite. Then refine it to cover meaningful scenarios. The goal is to see how AI accelerates test creation — and to practice ensuring the results are correct and relevant.

## Target files

- `packages/domain/src/pricing/calculate-discount.ts` — pure function, simple starting point
- `apps/api/src/modules/orders/orders.service.ts` — stateful service with multiple code paths

## Tasks

### Beginner

Generate a first test suite, run it, and check whether it actually tests what matters.

1. Open `packages/domain/src/pricing/calculate-discount.ts` and read the implementation.
2. Ask the AI to generate Vitest unit tests covering all current branches.
3. Run the tests with `npm run test` and confirm they pass.
4. Read each generated test carefully — do the names clearly describe what is being tested?
5. Ask the AI what it deliberately left out or what inputs it did not test.
6. Add at least one test the AI did not generate that you think is important.

Suggested prompt:

```text
Write clear Vitest unit tests for calculateDiscount. Cover all current branches and use descriptive test names that explain the expected behavior.
```

### Experienced

Push beyond the first draft. Find what is missing, challenge the implementation, and test a more complex target.

1. Run the existing tests in `apps/api/src/modules/orders/orders.service.test.ts` and note what is already covered.
2. Ask the AI to identify all untested code paths in `OrdersService`.
3. Generate tests for `listOrders` and `getOrder` in addition to the existing `cancelOrder` tests.
4. Ask the AI to find edge cases for `calculateDiscount` that the current implementation does not handle — zero, negative, or unknown tier values.
5. Refactor the test files to use Arrange-Act-Assert structure with clear section comments.
6. Ask the AI whether the `calculateDiscount` implementation is missing any business rules based on the tier model used elsewhere in the codebase.
7. If you find a missing rule, add it to the implementation and write a test that covers it.

Suggested prompt:

```text
Review the existing tests for OrdersService and calculateDiscount. Identify untested code paths and missing edge cases. Generate additional tests using Arrange-Act-Assert structure. Then assess whether the implementation itself is missing business rules.
```
