import { Router } from "express";
import { db } from "./db.js";
import { requireAuth } from "./auth.js";

export const refundsRouter = Router();

// POST /payments/:id/refunds
refundsRouter.post("/:id/refunds", requireAuth, async (req, res) => {
  const amount = Number(req.body.amount);
  if (amount <= 0) {
    return res.status(422).json({ error: "amount must be positive" });
  }

  const payment = await db.payments.find(req.params.id);
  if (!payment) return res.status(404).json({ error: "payment not found" });

  payment.refunded = (payment.refunded ?? 0) + amount;
  await db.payments.save(payment);

  res.status(201).json({ paymentId: payment.id, refunded: payment.refunded });
});
