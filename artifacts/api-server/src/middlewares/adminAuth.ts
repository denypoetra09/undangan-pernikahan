import type { NextFunction, Request, Response } from "express";

export const ADMIN_SESSION_COOKIE = "admin_session";
export const ADMIN_SESSION_VALUE = "authenticated";

export function isAdminAuthenticated(req: Request): boolean {
  return req.signedCookies?.[ADMIN_SESSION_COOKIE] === ADMIN_SESSION_VALUE;
}

export function requireAdmin(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  if (!isAdminAuthenticated(req)) {
    res.status(401).json({ error: "Not authenticated as admin" });
    return;
  }

  next();
}
