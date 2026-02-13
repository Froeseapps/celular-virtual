import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// === TABLE DEFINITIONS ===

export const simCards = pgTable("sim_cards", {
  id: serial("id").primaryKey(),
  phoneNumber: text("phone_number").notNull().unique(),
  country: text("country").notNull(), // e.g., "US", "UK", "BR"
  countryCode: text("country_code").notNull(), // e.g., "+1", "+44"
  operator: text("operator").notNull(), // e.g., "VirtualCell", "NetGlobal"
  status: text("status").notNull().default("active"), // active, offline
  color: text("color").notNull().default("blue"), // for UI customization
  createdAt: timestamp("created_at").defaultNow(),
});

export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  simCardId: integer("sim_card_id").notNull(), // Foreign key handled in relations
  sender: text("sender").notNull(), // e.g., "Google", "+1234567890"
  content: text("content").notNull(),
  isRead: boolean("is_read").default(false),
  receivedAt: timestamp("received_at").defaultNow(),
});

// === RELATIONS ===

export const simCardsRelations = relations(simCards, ({ many }) => ({
  messages: many(messages),
}));

export const messagesRelations = relations(messages, ({ one }) => ({
  simCard: one(simCards, {
    fields: [messages.simCardId],
    references: [simCards.id],
  }),
}));

// === SCHEMAS ===

export const insertSimCardSchema = createInsertSchema(simCards).omit({ 
  id: true, 
  createdAt: true 
});

export const insertMessageSchema = createInsertSchema(messages).omit({ 
  id: true, 
  receivedAt: true,
  isRead: true
});

// === TYPES ===

export type SimCard = typeof simCards.$inferSelect;
export type InsertSimCard = z.infer<typeof insertSimCardSchema>;

export type Message = typeof messages.$inferSelect;
export type InsertMessage = z.infer<typeof insertMessageSchema>;

// Request Types
export type CreateSimCardRequest = {
  country: string; // User selects country, backend generates number
};

export type SimulateMessageRequest = {
  simCardId: number;
  sender: string;
  content: string;
};
