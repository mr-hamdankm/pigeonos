import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const pigeonMessages = pgTable("pigeon_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  from: text("from").notNull(),
  to: text("to").notNull(),
  subject: text("subject").notNull(),
  content: text("content").notNull(),
  timestamp: timestamp("timestamp").defaultNow(),
  read: boolean("read").default(false),
});

export const swarmOperations = pgTable("swarm_operations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  target: text("target").notNull(),
  eta: text("eta").notNull(),
  status: text("status").notNull().default("active"),
  formation: text("formation").notNull().default("V-Pattern"),
  timestamp: timestamp("timestamp").defaultNow(),
});

export const swarmParticipants = pgTable("swarm_participants", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  swarmId: varchar("swarm_id").notNull(),
  pigeonName: text("pigeon_name").notNull(),
  status: text("status").notNull().default("online"), // online, away, offline
  position: text("position"),
});

export const weatherAlerts = pgTable("weather_alerts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  zone: text("zone").notNull(),
  type: text("type").notNull(), // threat, bread, clear
  title: text("title").notNull(),
  message: text("message").notNull(),
  severity: text("severity").notNull(), // low, medium, high
  timestamp: timestamp("timestamp").defaultNow(),
  active: boolean("active").default(true),
});

export const breadcrumbLocations = pgTable("breadcrumb_locations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  x: text("x").notNull(),
  y: text("y").notNull(),
  intensity: text("intensity").notNull(),
  type: text("type").notNull(), // bread, bagel, pretzel
  zone: text("zone").notNull(),
  timestamp: timestamp("timestamp").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertPigeonMessageSchema = createInsertSchema(pigeonMessages).omit({
  id: true,
  timestamp: true,
});

export const insertSwarmOperationSchema = createInsertSchema(swarmOperations).omit({
  id: true,
  timestamp: true,
});

export const insertSwarmParticipantSchema = createInsertSchema(swarmParticipants).omit({
  id: true,
});

export const insertWeatherAlertSchema = createInsertSchema(weatherAlerts).omit({
  id: true,
  timestamp: true,
});

export const insertBreadcrumbLocationSchema = createInsertSchema(breadcrumbLocations).omit({
  id: true,
  timestamp: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type PigeonMessage = typeof pigeonMessages.$inferSelect;
export type InsertPigeonMessage = z.infer<typeof insertPigeonMessageSchema>;
export type SwarmOperation = typeof swarmOperations.$inferSelect;
export type InsertSwarmOperation = z.infer<typeof insertSwarmOperationSchema>;
export type SwarmParticipant = typeof swarmParticipants.$inferSelect;
export type InsertSwarmParticipant = z.infer<typeof insertSwarmParticipantSchema>;
export type WeatherAlert = typeof weatherAlerts.$inferSelect;
export type InsertWeatherAlert = z.infer<typeof insertWeatherAlertSchema>;
export type BreadcrumbLocation = typeof breadcrumbLocations.$inferSelect;
export type InsertBreadcrumbLocation = z.infer<typeof insertBreadcrumbLocationSchema>;
