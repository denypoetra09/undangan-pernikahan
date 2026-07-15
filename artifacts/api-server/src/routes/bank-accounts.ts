import { Router, type IRouter, type Request, type Response } from "express";
import { asc, eq } from "drizzle-orm";
import { db, bankAccountsTable } from "@workspace/db";
import { CreateBankAccountBody, UpdateBankAccountBody } from "@workspace/api-zod";
import { requireAdmin } from "../middlewares/adminAuth";

const router: IRouter = Router();

router.get("/bank-accounts", async (_req: Request, res: Response) => {
  const accounts = await db
    .select()
    .from(bankAccountsTable)
    .orderBy(asc(bankAccountsTable.sortOrder), asc(bankAccountsTable.id));

  res.json(accounts);
});

router.post(
  "/bank-accounts",
  requireAdmin,
  async (req: Request, res: Response) => {
    const parsed = CreateBankAccountBody.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Data yang dikirim tidak valid" });
      return;
    }

    const [created] = await db
      .insert(bankAccountsTable)
      .values(parsed.data)
      .returning();

    res.status(201).json(created);
  },
);

router.patch(
  "/bank-accounts/:id",
  requireAdmin,
  async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const parsed = UpdateBankAccountBody.safeParse(req.body);
    if (!Number.isInteger(id) || !parsed.success) {
      res.status(400).json({ error: "Data yang dikirim tidak valid" });
      return;
    }

    const [updated] = await db
      .update(bankAccountsTable)
      .set(parsed.data)
      .where(eq(bankAccountsTable.id, id))
      .returning();

    if (!updated) {
      res.status(404).json({ error: "Rekening tidak ditemukan" });
      return;
    }

    res.json(updated);
  },
);

router.delete(
  "/bank-accounts/:id",
  requireAdmin,
  async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      res.status(404).json({ error: "Rekening tidak ditemukan" });
      return;
    }

    const [deleted] = await db
      .delete(bankAccountsTable)
      .where(eq(bankAccountsTable.id, id))
      .returning();

    if (!deleted) {
      res.status(404).json({ error: "Rekening tidak ditemukan" });
      return;
    }

    res.status(204).end();
  },
);

export default router;
