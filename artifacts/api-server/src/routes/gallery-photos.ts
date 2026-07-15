import { Router, type IRouter, type Request, type Response } from "express";
import { asc, eq } from "drizzle-orm";
import { db, galleryPhotosTable } from "@workspace/db";
import { CreateGalleryPhotoBody, UpdateGalleryPhotoBody } from "@workspace/api-zod";
import { requireAdmin } from "../middlewares/adminAuth";

const router: IRouter = Router();

router.get("/gallery-photos", async (_req: Request, res: Response) => {
  const photos = await db
    .select()
    .from(galleryPhotosTable)
    .orderBy(asc(galleryPhotosTable.sortOrder), asc(galleryPhotosTable.id));

  res.json(photos);
});

router.post(
  "/gallery-photos",
  requireAdmin,
  async (req: Request, res: Response) => {
    const parsed = CreateGalleryPhotoBody.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Data yang dikirim tidak valid" });
      return;
    }

    const [created] = await db
      .insert(galleryPhotosTable)
      .values(parsed.data)
      .returning();

    res.status(201).json(created);
  },
);

router.patch(
  "/gallery-photos/:id",
  requireAdmin,
  async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const parsed = UpdateGalleryPhotoBody.safeParse(req.body);
    if (!Number.isInteger(id) || !parsed.success) {
      res.status(400).json({ error: "Data yang dikirim tidak valid" });
      return;
    }

    const [updated] = await db
      .update(galleryPhotosTable)
      .set(parsed.data)
      .where(eq(galleryPhotosTable.id, id))
      .returning();

    if (!updated) {
      res.status(404).json({ error: "Foto tidak ditemukan" });
      return;
    }

    res.json(updated);
  },
);

router.delete(
  "/gallery-photos/:id",
  requireAdmin,
  async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      res.status(404).json({ error: "Foto tidak ditemukan" });
      return;
    }

    const [deleted] = await db
      .delete(galleryPhotosTable)
      .where(eq(galleryPhotosTable.id, id))
      .returning();

    if (!deleted) {
      res.status(404).json({ error: "Foto tidak ditemukan" });
      return;
    }

    res.status(204).end();
  },
);

export default router;
