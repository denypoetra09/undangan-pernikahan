import { Router, type IRouter, type Request, type Response } from "express";
import { desc, eq } from "drizzle-orm";
import { db, guestbookEntriesTable } from "@workspace/db";
import { CreateGuestbookEntryBody } from "@workspace/api-zod";
import { requireAdmin } from "../middlewares/adminAuth";

const router: IRouter = Router();

router.get("/guestbook", async (_req: Request, res: Response) => {
  const entries = await db
    .select()
    .from(guestbookEntriesTable)
    .orderBy(desc(guestbookEntriesTable.createdAt));

  res.json(entries);
});

router.get("/guestbook/summary", async (_req: Request, res: Response) => {
  const entries = await db.select().from(guestbookEntriesTable);

  const summary = entries.reduce(
    (acc, entry) => {
      acc.totalEntries += 1;
      if (entry.attendance === "hadir") {
        acc.hadirCount += 1;
        acc.totalGuestsHadir += entry.guestCount;
      } else if (entry.attendance === "tidak_hadir") {
        acc.tidakHadirCount += 1;
      } else {
        acc.raguCount += 1;
      }
      return acc;
    },
    {
      totalEntries: 0,
      totalGuestsHadir: 0,
      hadirCount: 0,
      tidakHadirCount: 0,
      raguCount: 0,
    },
  );

  res.json(summary);
});

router.post("/guestbook", async (req: Request, res: Response) => {
  const parsed = CreateGuestbookEntryBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Data yang dikirim tidak valid" });
    return;
  }

  const [created] = await db
    .insert(guestbookEntriesTable)
    .values(parsed.data)
    .returning();

  res.status(201).json(created);
});

router.delete(
  "/guestbook/:id",
  requireAdmin,
  async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      res.status(404).json({ error: "Ucapan tidak ditemukan" });
      return;
    }

    const [deleted] = await db
      .delete(guestbookEntriesTable)
      .where(eq(guestbookEntriesTable.id, id))
      .returning();

    if (!deleted) {
      res.status(404).json({ error: "Ucapan tidak ditemukan" });
      return;
    }

    res.status(204).end();
  },
);

export default router;
