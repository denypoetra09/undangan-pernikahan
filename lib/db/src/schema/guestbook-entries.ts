import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const attendanceValues = ["hadir", "tidak_hadir", "ragu"] as const;

export const guestbookEntriesTable = pgTable("guestbook_entries", {
  id: serial("id").primaryKey(),
  guestName: text("guest_name").notNull(),
  attendance: text("attendance", { enum: attendanceValues }).notNull(),
  guestCount: integer("guest_count").notNull().default(1),
  message: text("message"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertGuestbookEntrySchema = createInsertSchema(
  guestbookEntriesTable,
).omit({ id: true, createdAt: true });
export type InsertGuestbookEntry = z.infer<typeof insertGuestbookEntrySchema>;
export type GuestbookEntry = typeof guestbookEntriesTable.$inferSelect;
