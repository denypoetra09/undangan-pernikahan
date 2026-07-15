import { Router, type IRouter, type Request, type Response } from "express";
import { AdminLoginBody } from "@workspace/api-zod";
import {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_VALUE,
  isAdminAuthenticated,
} from "../middlewares/adminAuth";

const router: IRouter = Router();

const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

router.post("/admin/login", (req: Request, res: Response) => {
  const parsed = AdminLoginBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Password wajib diisi" });
    return;
  }

  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) {
    req.log.error("ADMIN_PASSWORD is not set");
    res.status(500).json({ error: "Admin login is not configured" });
    return;
  }

  if (parsed.data.password !== adminPassword) {
    res.status(401).json({ error: "Kata sandi salah" });
    return;
  }

  res.cookie(ADMIN_SESSION_COOKIE, ADMIN_SESSION_VALUE, {
    httpOnly: true,
    signed: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: THIRTY_DAYS_MS,
  });

  res.json({ authenticated: true });
});

router.post("/admin/logout", (req: Request, res: Response) => {
  res.clearCookie(ADMIN_SESSION_COOKIE);
  res.status(204).end();
});

router.get("/admin/session", (req: Request, res: Response) => {
  res.json({ authenticated: isAdminAuthenticated(req) });
});

export default router;
