import { Router, type IRouter, type Request, type Response } from "express";
import { asc, eq } from "drizzle-orm";
import { db, loveStoryItemsTable } from "@workspace/db";
import { CreateLoveStoryItemBody, UpdateLoveStoryItemBody } from "@workspace/api-zod";
import { requireAdmin } from "../middlewares/adminAuth";

const router: IRouter = Router();

router.get("/love-story", async (_req: Request, res: Response) => {
  const items = await db
    .select()
    .from(loveStoryItemsTable)
    .orderBy(asc(loveStoryItemsTable.sortOrder), asc(loveStoryItemsTable.id));

  res.json(items);
});

router.post(
  "/love-story",
  requireAdmin,
  async (req: Request, res: Response) => {
    const parsed = CreateLoveStoryItemBody.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Data yang dikirim tidak valid" });
      return;
    }

    const [created] = await db
      .insert(loveStoryItemsTable)
      .values(parsed.data)
      .returning();

    res.status(201).json(created);
  },
);

router.patch(
  "/love-story/:id",
  requireAdmin,
  async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const parsed = UpdateLoveStoryItemBody.safeParse(req.body);
    if (!Number.isInteger(id) || !parsed.success) {
      res.status(400).json({ error: "Data yang dikirim tidak valid" });
      return;
    }

    const [updated] = await db
      .update(loveStoryItemsTable)
      .set(parsed.data)
      .where(eq(loveStoryItemsTable.id, id))
      .returning();

    if (!updated) {
      res.status(404).json({ error: "Item tidak ditemukan" });
      return;
    }

    res.json(updated);
  },
);

router.delete(
  "/love-story/:id",
  requireAdmin,
  async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      res.status(404).json({ error: "Item tidak ditemukan" });
      return;
    }

    const [deleted] = await db
      .delete(loveStoryItemsTable)
      .where(eq(loveStoryItemsTable.id, id))
      .returning();

    if (!deleted) {
      res.status(404).json({ error: "Item tidak ditemukan" });
      return;
    }

    res.status(204).end();
  },
);

export default router;
