import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

// Helper to generate fake numbers
function generatePhoneNumber(countryCode: string): string {
  const randomDigits = Math.floor(Math.random() * 1000000000).toString().padStart(9, '0');
  return `${countryCode} ${randomDigits.slice(0, 3)} ${randomDigits.slice(3, 6)} ${randomDigits.slice(6)}`;
}

const COUNTRY_CODES: Record<string, string> = {
  "US": "+1",
  "UK": "+44",
  "BR": "+55",
  "JP": "+81",
  "DE": "+49",
  "FR": "+33"
};

const OPERATORS = ["VirtualCell", "NetGlobal", "SkyLink", "CyberConnect"];

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // === Sim Cards ===

  app.get(api.simCards.list.path, async (req, res) => {
    const sims = await storage.getSimCards();
    res.json(sims);
  });

  app.post(api.simCards.create.path, async (req, res) => {
    try {
      const input = api.simCards.create.input.parse(req.body);
      const countryCode = COUNTRY_CODES[input.country] || "+1";
      
      const newSim = await storage.createSimCard({
        country: input.country,
        countryCode: countryCode,
        phoneNumber: generatePhoneNumber(countryCode),
        operator: OPERATORS[Math.floor(Math.random() * OPERATORS.length)],
        status: "active",
        color: ["blue", "purple", "green", "orange"][Math.floor(Math.random() * 4)],
      });

      // Welcome message
      await storage.createMessage({
        simCardId: newSim.id,
        sender: "System",
        content: `Welcome to your new ${input.country} virtual chip! Your number is ${newSim.phoneNumber}.`,
      });

      res.status(201).json(newSim);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  app.get(api.simCards.get.path, async (req, res) => {
    const sim = await storage.getSimCard(Number(req.params.id));
    if (!sim) return res.status(404).json({ message: "Sim card not found" });
    res.json(sim);
  });

  app.delete(api.simCards.delete.path, async (req, res) => {
    const sim = await storage.getSimCard(Number(req.params.id));
    if (!sim) return res.status(404).json({ message: "Sim card not found" });
    
    await storage.deleteSimCard(Number(req.params.id));
    res.status(204).send();
  });

  // === Messages ===

  app.get(api.messages.list.path, async (req, res) => {
    const sim = await storage.getSimCard(Number(req.params.id));
    if (!sim) return res.status(404).json({ message: "Sim card not found" });
    
    const messages = await storage.getMessagesBySimId(Number(req.params.id));
    res.json(messages);
  });

  app.post(api.messages.simulate.path, async (req, res) => {
    try {
      const input = api.messages.simulate.input.parse(req.body);
      const sim = await storage.getSimCard(input.simCardId);
      if (!sim) return res.status(404).json({ message: "Sim card not found" });

      const message = await storage.createMessage({
        simCardId: input.simCardId,
        sender: input.sender,
        content: input.content,
      });

      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  app.patch(api.messages.markRead.path, async (req, res) => {
    const updated = await storage.markMessageAsRead(Number(req.params.id));
    if (!updated) return res.status(404).json({ message: "Message not found" });
    res.json(updated);
  });

  // Seed the database with initial data
  await seedDatabase();

  return httpServer;
}

export async function seedDatabase() {
  const sims = await storage.getSimCards();
  if (sims.length === 0) {
    const sim = await storage.createSimCard({
      country: "US",
      countryCode: "+1",
      phoneNumber: "+1 555 0199 882",
      operator: "VirtualCell",
      status: "active",
      color: "blue"
    });
    
    await storage.createMessage({
      simCardId: sim.id,
      sender: "Google",
      content: "Your verification code is 123456. Do not share this with anyone."
    });
    
    await storage.createMessage({
      simCardId: sim.id,
      sender: "+1 555 0100",
      content: "Hey! Just checking out this new virtual phone. Pretty cool!"
    });
  }
}
