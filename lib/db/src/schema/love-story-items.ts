import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const loveStoryItemsTable = pgTable("love_story_items", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  storyDate: text("story_date"),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertLoveStoryItemSchema = createInsertSchema(
  loveStoryItemsTable,
).omit({ id: true, createdAt: true });
export type InsertLoveStoryItem = z.infer<typeof insertLoveStoryItemSchema>;
export type LoveStoryItem = typeof loveStoryItemsTable.$inferSelect;
