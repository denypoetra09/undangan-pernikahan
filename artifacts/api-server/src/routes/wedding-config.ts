import { Router, type IRouter, type Request, type Response } from "express";
import { eq } from "drizzle-orm";
import { db, weddingConfigTable } from "@workspace/db";
import { UpdateWeddingConfigBody } from "@workspace/api-zod";
import { requireAdmin } from "../middlewares/adminAuth";

const router: IRouter = Router();

const SINGLETON_ID = 1;

router.get("/wedding-config", async (_req: Request, res: Response) => {
  const [config] = await db
    .select()
    .from(weddingConfigTable)
    .where(eq(weddingConfigTable.id, SINGLETON_ID));

  if (!config) {
    res.status(500).json({ error: "Wedding config has not been seeded" });
    return;
  }

  res.json(config);
});

router.patch(
  "/wedding-config",
  requireAdmin,
  async (req: Request, res: Response) => {
    const parsed = UpdateWeddingConfigBody.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Data yang dikirim tidak valid" });
      return;
    }

    const [updated] = await db
      .update(weddingConfigTable)
      .set({ ...parsed.data, updatedAt: new Date() })
      .where(eq(weddingConfigTable.id, SINGLETON_ID))
      .returning();

    if (!updated) {
      res.status(500).json({ error: "Wedding config has not been seeded" });
      return;
    }

    res.json(updated);
  },
);

export default router;
