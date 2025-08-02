import { 
  type User, 
  type InsertUser,
  type PigeonMessage,
  type InsertPigeonMessage,
  type SwarmOperation,
  type InsertSwarmOperation,
  type SwarmParticipant,
  type InsertSwarmParticipant,
  type WeatherAlert,
  type InsertWeatherAlert,
  type BreadcrumbLocation,
  type InsertBreadcrumbLocation
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // PigeonMail
  getMessages(to?: string): Promise<PigeonMessage[]>;
  createMessage(message: InsertPigeonMessage): Promise<PigeonMessage>;
  markMessageAsRead(id: string): Promise<void>;
  
  // Swarm Operations
  getActiveSwarmOperations(): Promise<SwarmOperation[]>;
  createSwarmOperation(operation: InsertSwarmOperation): Promise<SwarmOperation>;
  getSwarmParticipants(swarmId: string): Promise<SwarmParticipant[]>;
  addSwarmParticipant(participant: InsertSwarmParticipant): Promise<SwarmParticipant>;
  updateParticipantStatus(id: string, status: string): Promise<void>;
  
  // Weather Alerts
  getActiveWeatherAlerts(): Promise<WeatherAlert[]>;
  createWeatherAlert(alert: InsertWeatherAlert): Promise<WeatherAlert>;
  
  // Breadcrumb Locations
  getBreadcrumbLocations(zone?: string): Promise<BreadcrumbLocation[]>;
  createBreadcrumbLocation(location: InsertBreadcrumbLocation): Promise<BreadcrumbLocation>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private messages: Map<string, PigeonMessage>;
  private swarmOperations: Map<string, SwarmOperation>;
  private swarmParticipants: Map<string, SwarmParticipant>;
  private weatherAlerts: Map<string, WeatherAlert>;
  private breadcrumbLocations: Map<string, BreadcrumbLocation>;

  constructor() {
    this.users = new Map();
    this.messages = new Map();
    this.swarmOperations = new Map();
    this.swarmParticipants = new Map();
    this.weatherAlerts = new Map();
    this.breadcrumbLocations = new Map();
    
    this.initializeMockData();
  }

  private initializeMockData() {
    // Initialize some sample data
    const swarmId1 = randomUUID();
    const swarmOp1: SwarmOperation = {
      id: swarmId1,
      name: "Operation Bagel",
      target: "Central Park Fountain",
      eta: "14:30",
      status: "active",
      formation: "V-Pattern",
      timestamp: new Date(),
    };
    this.swarmOperations.set(swarmId1, swarmOp1);

    // Sample messages
    const msg1: PigeonMessage = {
      id: randomUUID(),
      from: "GrayWing47",
      to: "Player",
      subject: "Premium sourdough crumbs!",
      content: "Coo coo! Found premium sourdough crumbs near the fountain. High quality stuff!",
      timestamp: new Date(Date.now() - 120000), // 2 min ago
      read: false,
    };
    this.messages.set(msg1.id, msg1);

    const msg2: PigeonMessage = {
      id: randomUUID(),
      from: "FlockLeader1",
      to: "Player",
      subject: "Emergency: Cat spotted!",
      content: "Emergency: Cat spotted in Zone 4. Evacuate immediately! This is not a drill!",
      timestamp: new Date(Date.now() - 900000), // 15 min ago
      read: false,
    };
    this.messages.set(msg2.id, msg2);

    const msg3: PigeonMessage = {
      id: randomUUID(),
      from: "BreadHunter",
      to: "Player",
      subject: "Weekly swarm meeting",
      content: "Weekly swarm coordination meeting - Sunday 3PM. Please confirm attendance.",
      timestamp: new Date(Date.now() - 3600000), // 1 hour ago
      read: false,
    };
    this.messages.set(msg3.id, msg3);

    // Sample participants
    const participants = [
      { pigeonName: "GrayWing47", status: "online" },
      { pigeonName: "FlockLeader1", status: "online" },
      { pigeonName: "BreadHunter", status: "away" },
      { pigeonName: "CrumbSeeker", status: "offline" },
    ];

    participants.forEach(p => {
      const participant: SwarmParticipant = {
        id: randomUUID(),
        swarmId: swarmId1,
        pigeonName: p.pigeonName,
        status: p.status,
        position: undefined,
      };
      this.swarmParticipants.set(participant.id, participant);
    });

    // Sample weather alerts
    const alerts = [
      {
        zone: "Zone 6",
        type: "clear",
        title: "Mild drizzle conditions",
        message: "Mild drizzle. Good for reflective thinking.",
        severity: "low",
      },
      {
        zone: "Zone 6",
        type: "threat",
        title: "THREAT ALERT",
        message: "Too many kids with water guns in Zone 6. Abort mission.",
        severity: "high",
      },
      {
        zone: "Central Fountain",
        type: "bread",
        title: "BREAD ALERT",
        message: "Fresh bagels spotted near Central Fountain. High competition expected.",
        severity: "medium",
      },
      {
        zone: "Zone 2",
        type: "clear",
        title: "ALL CLEAR",
        message: "Zone 2 bench area optimal for landing. Elderly humans feeding pigeons.",
        severity: "low",
      },
    ];

    alerts.forEach(alert => {
      const weatherAlert: WeatherAlert = {
        id: randomUUID(),
        zone: alert.zone,
        type: alert.type,
        title: alert.title,
        message: alert.message,
        severity: alert.severity,
        timestamp: new Date(),
        active: true,
      };
      this.weatherAlerts.set(weatherAlert.id, weatherAlert);
    });

    // Sample breadcrumb locations
    const breadcrumbs = [
      { x: "72", y: "40", intensity: "8", type: "bread", zone: "Zone 3" },
      { x: "136", y: "120", intensity: "6", type: "bagel", zone: "Zone 3" },
      { x: "200", y: "56", intensity: "10", type: "pretzel", zone: "Zone 3" },
      { x: "88", y: "64", intensity: "4", type: "bread", zone: "Zone 3" },
      { x: "160", y: "96", intensity: "7", type: "bagel", zone: "Zone 3" },
    ];

    breadcrumbs.forEach(bc => {
      const breadcrumb: BreadcrumbLocation = {
        id: randomUUID(),
        x: bc.x,
        y: bc.y,
        intensity: bc.intensity,
        type: bc.type,
        zone: bc.zone,
        timestamp: new Date(),
      };
      this.breadcrumbLocations.set(breadcrumb.id, breadcrumb);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getMessages(to?: string): Promise<PigeonMessage[]> {
    const messages = Array.from(this.messages.values());
    if (to) {
      return messages.filter(msg => msg.to === to).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
    }
    return messages.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }

  async createMessage(message: InsertPigeonMessage): Promise<PigeonMessage> {
    const id = randomUUID();
    const newMessage: PigeonMessage = {
      ...message,
      id,
      timestamp: new Date(),
      read: false,
    };
    this.messages.set(id, newMessage);
    return newMessage;
  }

  async markMessageAsRead(id: string): Promise<void> {
    const message = this.messages.get(id);
    if (message) {
      message.read = true;
      this.messages.set(id, message);
    }
  }

  async getActiveSwarmOperations(): Promise<SwarmOperation[]> {
    return Array.from(this.swarmOperations.values()).filter(op => op.status === "active");
  }

  async createSwarmOperation(operation: InsertSwarmOperation): Promise<SwarmOperation> {
    const id = randomUUID();
    const newOperation: SwarmOperation = {
      ...operation,
      id,
      timestamp: new Date(),
    };
    this.swarmOperations.set(id, newOperation);
    return newOperation;
  }

  async getSwarmParticipants(swarmId: string): Promise<SwarmParticipant[]> {
    return Array.from(this.swarmParticipants.values()).filter(p => p.swarmId === swarmId);
  }

  async addSwarmParticipant(participant: InsertSwarmParticipant): Promise<SwarmParticipant> {
    const id = randomUUID();
    const newParticipant: SwarmParticipant = {
      ...participant,
      id,
    };
    this.swarmParticipants.set(id, newParticipant);
    return newParticipant;
  }

  async updateParticipantStatus(id: string, status: string): Promise<void> {
    const participant = this.swarmParticipants.get(id);
    if (participant) {
      participant.status = status;
      this.swarmParticipants.set(id, participant);
    }
  }

  async getActiveWeatherAlerts(): Promise<WeatherAlert[]> {
    return Array.from(this.weatherAlerts.values()).filter(alert => alert.active);
  }

  async createWeatherAlert(alert: InsertWeatherAlert): Promise<WeatherAlert> {
    const id = randomUUID();
    const newAlert: WeatherAlert = {
      ...alert,
      id,
      timestamp: new Date(),
      active: true,
    };
    this.weatherAlerts.set(id, newAlert);
    return newAlert;
  }

  async getBreadcrumbLocations(zone?: string): Promise<BreadcrumbLocation[]> {
    const locations = Array.from(this.breadcrumbLocations.values());
    if (zone) {
      return locations.filter(loc => loc.zone === zone);
    }
    return locations;
  }

  async createBreadcrumbLocation(location: InsertBreadcrumbLocation): Promise<BreadcrumbLocation> {
    const id = randomUUID();
    const newLocation: BreadcrumbLocation = {
      ...location,
      id,
      timestamp: new Date(),
    };
    this.breadcrumbLocations.set(id, newLocation);
    return newLocation;
  }
}

export const storage = new MemStorage();
