import { int, mysqlTable, text, timestamp, varchar, decimal, json, boolean, mysqlEnum } from "drizzle-orm/mysql-core";

/**
 * Integrated Roadmap Schema
 * Extends existing AYMENOS schema with roadmap generation capabilities
 * These tables work alongside the main schema.ts
 */

// Projects table - stores project information for roadmap generation
export const roadmapProjects = mysqlTable("roadmapProjects", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  projectType: varchar("projectType", { length: 100 }).notNull(), // e.g., "English Learning Platform", "AI Government"
  status: mysqlEnum("status", ["planning", "in_progress", "completed", "archived"]).default("planning").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// Roadmaps table - AI-generated roadmaps for projects
export const generatedRoadmaps = mysqlTable("generatedRoadmaps", {
  id: int("id").autoincrement().primaryKey(),
  projectId: int("projectId").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  totalPhases: int("totalPhases").notNull(),
  estimatedDuration: varchar("estimatedDuration", { length: 100 }), // e.g., "6 months", "12 weeks"
  roadmapData: json("roadmapData"), // Store the complete roadmap JSON from LLM
  generatedAt: timestamp("generatedAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// Milestones table - individual roadmap milestones
export const roadmapMilestones = mysqlTable("roadmapMilestones", {
  id: int("id").autoincrement().primaryKey(),
  roadmapId: int("roadmapId").notNull(),
  phaseNumber: int("phaseNumber").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  duration: varchar("duration", { length: 100 }),
  priority: mysqlEnum("priority", ["low", "medium", "high", "critical"]).default("medium").notNull(),
  status: mysqlEnum("status", ["planned", "in_progress", "completed", "delayed"]).default("planned").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// Contributors table - tracks who contributed data
export const roadmapContributors = mysqlTable("roadmapContributors", {
  id: int("id").autoincrement().primaryKey(),
  projectId: int("projectId").notNull(),
  userId: int("userId").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }),
  expertise: varchar("expertise", { length: 255 }), // e.g., "AI/ML", "Product Design"
  totalContributions: int("totalContributions").default(0).notNull(),
  accuracyScore: decimal("accuracyScore", { precision: 5, scale: 2 }).default("0.00").notNull(),
  joinedAt: timestamp("joinedAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// Data Points table - individual pieces of data contributed
export const roadmapDataPoints = mysqlTable("roadmapDataPoints", {
  id: int("id").autoincrement().primaryKey(),
  projectId: int("projectId").notNull(),
  milestoneId: int("milestoneId"),
  contributorId: int("contributorId").notNull(),
  dataType: varchar("dataType", { length: 100 }).notNull(), // e.g., "feature", "requirement", "timeline"
  content: text("content").notNull(),
  category: varchar("category", { length: 100 }), // e.g., "technical", "business", "design"
  accuracy: decimal("accuracy", { precision: 5, scale: 2 }).default("0.00").notNull(),
  isValidated: boolean("isValidated").default(false).notNull(),
  votes: int("votes").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// Accuracy Metrics table - tracks accuracy trends
export const roadmapAccuracyMetrics = mysqlTable("roadmapAccuracyMetrics", {
  id: int("id").autoincrement().primaryKey(),
  projectId: int("projectId").notNull(),
  contributorId: int("contributorId"),
  metricType: varchar("metricType", { length: 100 }).notNull(),
  accuracy: decimal("accuracy", { precision: 5, scale: 2 }).notNull(),
  totalDataPoints: int("totalDataPoints").notNull(),
  validatedDataPoints: int("validatedDataPoints").notNull(),
  recordedAt: timestamp("recordedAt").defaultNow().notNull(),
});

// Types for TypeScript
export type RoadmapProject = typeof roadmapProjects.$inferSelect;
export type InsertRoadmapProject = typeof roadmapProjects.$inferInsert;

export type GeneratedRoadmap = typeof generatedRoadmaps.$inferSelect;
export type InsertGeneratedRoadmap = typeof generatedRoadmaps.$inferInsert;

export type RoadmapMilestone = typeof roadmapMilestones.$inferSelect;
export type InsertRoadmapMilestone = typeof roadmapMilestones.$inferInsert;

export type RoadmapContributor = typeof roadmapContributors.$inferSelect;
export type InsertRoadmapContributor = typeof roadmapContributors.$inferInsert;

export type RoadmapDataPoint = typeof roadmapDataPoints.$inferSelect;
export type InsertRoadmapDataPoint = typeof roadmapDataPoints.$inferInsert;

export type RoadmapAccuracyMetrics = typeof roadmapAccuracyMetrics.$inferSelect;
export type InsertRoadmapAccuracyMetrics = typeof roadmapAccuracyMetrics.$inferInsert;
