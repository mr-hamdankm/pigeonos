import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertPigeonMessageSchema, insertSwarmOperationSchema, insertSwarmParticipantSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // PigeonMail routes
  app.get("/api/messages", async (req, res) => {
    try {
      const to = req.query.to as string;
      const messages = await storage.getMessages(to || "Player");
      res.json(messages);
    } catch (error) {
      console.error("Error fetching messages:", error);
      res.status(500).json({ message: "Failed to fetch messages" });
    }
  });

  app.post("/api/messages", async (req, res) => {
    try {
      const messageData = insertPigeonMessageSchema.parse(req.body);
      const message = await storage.createMessage(messageData);
      res.json(message);
    } catch (error) {
      console.error("Error creating message:", error);
      res.status(400).json({ message: "Invalid message data" });
    }
  });

  app.put("/api/messages/:id/read", async (req, res) => {
    try {
      await storage.markMessageAsRead(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error marking message as read:", error);
      res.status(500).json({ message: "Failed to mark message as read" });
    }
  });

  // Swarm coordination routes
  app.get("/api/swarm/operations", async (req, res) => {
    try {
      const operations = await storage.getActiveSwarmOperations();
      res.json(operations);
    } catch (error) {
      console.error("Error fetching swarm operations:", error);
      res.status(500).json({ message: "Failed to fetch swarm operations" });
    }
  });

  app.post("/api/swarm/operations", async (req, res) => {
    try {
      const operationData = insertSwarmOperationSchema.parse(req.body);
      const operation = await storage.createSwarmOperation(operationData);
      res.json(operation);
    } catch (error) {
      console.error("Error creating swarm operation:", error);
      res.status(400).json({ message: "Invalid operation data" });
    }
  });

  app.get("/api/swarm/operations/:id/participants", async (req, res) => {
    try {
      const participants = await storage.getSwarmParticipants(req.params.id);
      res.json(participants);
    } catch (error) {
      console.error("Error fetching participants:", error);
      res.status(500).json({ message: "Failed to fetch participants" });
    }
  });

  app.post("/api/swarm/participants", async (req, res) => {
    try {
      const participantData = insertSwarmParticipantSchema.parse(req.body);
      const participant = await storage.addSwarmParticipant(participantData);
      res.json(participant);
    } catch (error) {
      console.error("Error adding participant:", error);
      res.status(400).json({ message: "Invalid participant data" });
    }
  });

  app.put("/api/swarm/participants/:id/status", async (req, res) => {
    try {
      const { status } = req.body;
      if (!status || typeof status !== "string") {
        return res.status(400).json({ message: "Invalid status" });
      }
      await storage.updateParticipantStatus(req.params.id, status);
      res.json({ success: true });
    } catch (error) {
      console.error("Error updating participant status:", error);
      res.status(500).json({ message: "Failed to update participant status" });
    }
  });

  // Weather alerts routes
  app.get("/api/weather/alerts", async (req, res) => {
    try {
      const alerts = await storage.getActiveWeatherAlerts();
      res.json(alerts);
    } catch (error) {
      console.error("Error fetching weather alerts:", error);
      res.status(500).json({ message: "Failed to fetch weather alerts" });
    }
  });

  // Breadcrumb locations routes
  app.get("/api/breadcrumbs", async (req, res) => {
    try {
      const zone = req.query.zone as string;
      const locations = await storage.getBreadcrumbLocations(zone);
      res.json(locations);
    } catch (error) {
      console.error("Error fetching breadcrumb locations:", error);
      res.status(500).json({ message: "Failed to fetch breadcrumb locations" });
    }
  });

  // Current time endpoint
  app.get("/api/time", (req, res) => {
    res.json({ 
      time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
      fullTime: new Date().toISOString()
    });
  });

  // System stats endpoint
  app.get("/api/stats", async (req, res) => {
    try {
      const messages = await storage.getMessages();
      const breadcrumbs = await storage.getBreadcrumbLocations();
      const activeTrails = Math.floor(Math.random() * 50) + 200; // Simulate varying trail count
      
      res.json({
        activeTrails,
        totalMessages: messages.length,
        unreadMessages: messages.filter(m => !m.read).length,
        breadcrumbLocations: breadcrumbs.length,
        currentZone: "Zone 3 (High Carb Density)"
      });
    } catch (error) {
      console.error("Error fetching stats:", error);
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
