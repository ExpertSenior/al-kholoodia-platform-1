import { int, mysqlTable, text, timestamp, varchar, decimal, json, boolean, mysqlEnum } from "drizzle-orm/mysql-core";

/**
 * Roadmap Generator Schema
 * Tracks projects, roadmaps, milestones, contributors, and data accuracy
 */

// Projects table - stores project information
export const projects = mysqlTable("projects", {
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
export const roadmaps = mysqlTable("roadmaps", {
  id: int("id").autoincrement().primaryKey(),
  projectId: int("projectId").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  totalPhases: int("totalPhases").notNull(),
  estimatedDuration: varchar("estimatedDuration", { length: 100 }), // e.g., "6 months", "12 weeks"
  generatedAt: timestamp("generatedAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// Milestones table - individual roadmap milestones
export const milestones = mysqlTable("milestones", {
  id: int("id").autoincrement().primaryKey(),
  roadmapId: int("roadmapId").notNull(),
  phaseNumber: int("phaseNumber").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  startDate: timestamp("startDate"),
  endDate: timestamp("endDate"),
  status: mysqlEnum("status", ["planned", "in_progress", "completed", "delayed"]).default("planned").notNull(),
  priority: mysqlEnum("priority", ["low", "medium", "high", "critical"]).default("medium").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// Contributors table - tracks who contributed data
export const contributors = mysqlTable("contributors", {
  id: int("id").autoincrement().primaryKey(),
  projectId: int("projectId").notNull(),
  userId: int("userId").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }),
  expertise: varchar("expertise", { length: 255 }), // e.g., "AI/ML", "Product Design", "Education"
  totalContributions: int("totalContributions").default(0).notNull(),
  accuracyScore: decimal("accuracyScore", { precision: 5, scale: 2 }).default("0.00").notNull(), // 0-100
  joinedAt: timestamp("joinedAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// Data Points table - individual pieces of data contributed
export const dataPoints = mysqlTable("dataPoints", {
  id: int("id").autoincrement().primaryKey(),
  projectId: int("projectId").notNull(),
  milestoneId: int("milestoneId"),
  contributorId: int("contributorId").notNull(),
  dataType: varchar("dataType", { length: 100 }).notNull(), // e.g., "feature", "requirement", "timeline", "resource"
  content: text("content").notNull(),
  category: varchar("category", { length: 100 }), // e.g., "technical", "business", "design"
  accuracy: decimal("accuracy", { precision: 5, scale: 2 }).default("0.00").notNull(), // 0-100, calculated by validation
  isValidated: boolean("isValidated").default(false).notNull(),
  validatedBy: int("validatedBy"), // User ID of validator
  validationScore: decimal("validationScore", { precision: 5, scale: 2 }), // 0-100
  votes: int("votes").default(0).notNull(), // Community votes on accuracy
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// Data Lineage table - links data to milestones and outcomes
export const dataLineage = mysqlTable("dataLineage", {
  id: int("id").autoincrement().primaryKey(),
  projectId: int("projectId").notNull(),
  sourceDataPointId: int("sourceDataPointId").notNull(),
  targetMilestoneId: int("targetMilestoneId"),
  targetDataPointId: int("targetDataPointId"),
  relationshipType: varchar("relationshipType", { length: 100 }).notNull(), // e.g., "influences", "requires", "enables"
  confidence: decimal("confidence", { precision: 5, scale: 2 }).default("1.00").notNull(), // 0-1
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// Accuracy Metrics table - tracks accuracy trends
export const accuracyMetrics = mysqlTable("accuracyMetrics", {
  id: int("id").autoincrement().primaryKey(),
  projectId: int("projectId").notNull(),
  contributorId: int("contributorId"),
  metricType: varchar("metricType", { length: 100 }).notNull(), // e.g., "overall", "by_category", "by_milestone"
  accuracy: decimal("accuracy", { precision: 5, scale: 2 }).notNull(), // 0-100
  totalDataPoints: int("totalDataPoints").notNull(),
  validatedDataPoints: int("validatedDataPoints").notNull(),
  averageVotes: decimal("averageVotes", { precision: 5, scale: 2 }).notNull(),
  trend: mysqlEnum("trend", ["improving", "stable", "declining"]).default("stable").notNull(),
  recordedAt: timestamp("recordedAt").defaultNow().notNull(),
});

// Roadmap Analytics table - aggregated metrics
export const roadmapAnalytics = mysqlTable("roadmapAnalytics", {
  id: int("id").autoincrement().primaryKey(),
  roadmapId: int("roadmapId").notNull(),
  totalContributors: int("totalContributors").notNull(),
  totalDataPoints: int("totalDataPoints").notNull(),
  averageAccuracy: decimal("averageAccuracy", { precision: 5, scale: 2 }).notNull(),
  completionPercentage: decimal("completionPercentage", { precision: 5, scale: 2 }).notNull(),
  topContributors: json("topContributors"), // JSON array of top 5 contributors
  dataQualityScore: decimal("dataQualityScore", { precision: 5, scale: 2 }).notNull(),
  lastUpdated: timestamp("lastUpdated").defaultNow().onUpdateNow().notNull(),
});

// Types for TypeScript
export type Project = typeof projects.$inferSelect;
export type InsertProject = typeof projects.$inferInsert;

export type Roadmap = typeof roadmaps.$inferSelect;
export type InsertRoadmap = typeof roadmaps.$inferInsert;

export type Milestone = typeof milestones.$inferSelect;
export type InsertMilestone = typeof milestones.$inferInsert;

export type Contributor = typeof contributors.$inferSelect;
export type InsertContributor = typeof contributors.$inferInsert;

export type DataPoint = typeof dataPoints.$inferSelect;
export type InsertDataPoint = typeof dataPoints.$inferInsert;

export type DataLineage = typeof dataLineage.$inferSelect;
export type InsertDataLineage = typeof dataLineage.$inferInsert;

export type AccuracyMetrics = typeof accuracyMetrics.$inferSelect;
export type InsertAccuracyMetrics = typeof accuracyMetrics.$inferInsert;

export type RoadmapAnalytics = typeof roadmapAnalytics.$inferSelect;
export type InsertRoadmapAnalytics = typeof roadmapAnalytics.$inferInsert;
