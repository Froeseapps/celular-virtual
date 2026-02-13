import { db } from "./db";
import {
  simCards,
  messages,
  type SimCard,
  type InsertSimCard,
  type Message,
  type InsertMessage
} from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Sim Cards
  getSimCards(): Promise<SimCard[]>;
  getSimCard(id: number): Promise<SimCard | undefined>;
  createSimCard(simCard: InsertSimCard): Promise<SimCard>;
  deleteSimCard(id: number): Promise<void>;

  // Messages
  getMessagesBySimId(simCardId: number): Promise<Message[]>;
  createMessage(message: InsertMessage): Promise<Message>;
  markMessageAsRead(id: number): Promise<Message | undefined>;
}

export class DatabaseStorage implements IStorage {
  async getSimCards(): Promise<SimCard[]> {
    return await db.select().from(simCards).orderBy(desc(simCards.createdAt));
  }

  async getSimCard(id: number): Promise<SimCard | undefined> {
    const [sim] = await db.select().from(simCards).where(eq(simCards.id, id));
    return sim;
  }

  async createSimCard(simCard: InsertSimCard): Promise<SimCard> {
    const [newSim] = await db.insert(simCards).values(simCard).returning();
    return newSim;
  }

  async deleteSimCard(id: number): Promise<void> {
    await db.delete(messages).where(eq(messages.simCardId, id)); // Cascade delete messages
    await db.delete(simCards).where(eq(simCards.id, id));
  }

  async getMessagesBySimId(simCardId: number): Promise<Message[]> {
    return await db
      .select()
      .from(messages)
      .where(eq(messages.simCardId, simCardId))
      .orderBy(desc(messages.receivedAt));
  }

  async createMessage(message: InsertMessage): Promise<Message> {
    const [newMessage] = await db.insert(messages).values(message).returning();
    return newMessage;
  }

  async markMessageAsRead(id: number): Promise<Message | undefined> {
    const [updated] = await db
      .update(messages)
      .set({ isRead: true })
      .where(eq(messages.id, id))
      .returning();
    return updated;
  }
}

export const storage = new DatabaseStorage();
