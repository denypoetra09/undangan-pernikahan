import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

// Singleton table: always exactly one row (id = 1).
export const weddingConfigTable = pgTable("wedding_config", {
  id: serial("id").primaryKey(),
  groomName: text("groom_name").notNull(),
  groomFullName: text("groom_full_name").notNull(),
  groomParents: text("groom_parents").notNull().default(""),
  brideName: text("bride_name").notNull(),
  brideFullName: text("bride_full_name").notNull(),
  brideParents: text("bride_parents").notNull().default(""),
  coverPhotoUrl: text("cover_photo_url"),
  openingQuote: text("opening_quote"),
  akadDate: text("akad_date"),
  akadTime: text("akad_time"),
  akadLocationName: text("akad_location_name"),
  akadLocationAddress: text("akad_location_address"),
  akadMapsUrl: text("akad_maps_url"),
  resepsiDate: text("resepsi_date"),
  resepsiTime: text("resepsi_time"),
  resepsiLocationName: text("resepsi_location_name"),
  resepsiLocationAddress: text("resepsi_location_address"),
  resepsiMapsUrl: text("resepsi_maps_url"),
  songUrl: text("song_url"),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertWeddingConfigSchema = createInsertSchema(
  weddingConfigTable,
).omit({ id: true, updatedAt: true });
export type InsertWeddingConfig = z.infer<typeof insertWeddingConfigSchema>;
export type WeddingConfig = typeof weddingConfigTable.$inferSelect;
