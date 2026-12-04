# Refunds v2 design

Owner: Payments team · Status: Approved · Review: see calendar "Refunds v2 design review"

## Goal
Let support agents issue full or partial refunds safely.

## Requirements
1. Amount must be a positive number with at most 2 decimal places.
2. Total refunded for a payment must never exceed the original captured amount.
3. Refunds must be idempotent: the client sends an `Idempotency-Key` header; a repeated key returns the original result and does not refund twice.
4. Concurrent refunds on the same payment must not race (use a row lock or a conditional update).
5. Only users with the `refunds:write` role can issue refunds.
6. Every refund writes an audit log entry: who, when, payment id, amount, reason.
7. Return `404` if the payment does not exist, `409` if it is not in `captured` state, `422` if the amount is invalid.

## Out of scope
Refunds to a different payment method.
