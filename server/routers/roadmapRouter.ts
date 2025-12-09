import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";
import { generateRoadmapWithFallback } from "../roadmapGenerator";

/**
 * Roadmap Router
 * tRPC procedures for roadmap generation and management
 */

const projectInputSchema = z.object({
  name: z.string().min(1, "Project name is required"),
  type: z.string().min(1, "Project type is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  targetAudience: z.string().optional(),
  timeline: z.string().optional(),
  budget: z.string().optional(),
  team: z.string().optional(),
});

export const roadmapRouter = router({
  /**
   * Generate a roadmap for a given project
   * Uses LLM for intelligent generation with fallback to mock data
   */
  generate: publicProcedure.input(projectInputSchema).mutation(async ({ input }) => {
    try {
      const roadmap = await generateRoadmapWithFallback({
        name: input.name,
        type: input.type,
        description: input.description,
        targetAudience: input.targetAudience,
        timeline: input.timeline,
        budget: input.budget,
        team: input.team,
      });

      return {
        success: true,
        data: roadmap,
      };
    } catch (error) {
      console.error("Error generating roadmap:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Failed to generate roadmap",
      };
    }
  }),

  /**
   * Get example roadmaps for different project types
   */
  getExamples: publicProcedure.query(() => {
    return {
      examples: [
        {
          name: "English Learning Platform",
          type: "EdTech",
          description: "A comprehensive platform for learning English with AI tutors and personalized lessons",
        },
        {
          name: "AI Government System",
          type: "Government",
          description: "Autonomous AI government with blockchain justice system and democratic governance",
        },
        {
          name: "Mobile Learning App",
          type: "Mobile App",
          description: "iOS and Android app for language learning with offline support",
        },
        {
          name: "E-commerce Platform",
          type: "SaaS",
          description: "Full-featured e-commerce platform with payment processing and inventory management",
        },
        {
          name: "Social Network",
          type: "Social",
          description: "Community platform for connecting users with shared interests",
        },
      ],
    };
  }),

  /**
   * Get project types for dropdown selection
   */
  getProjectTypes: publicProcedure.query(() => {
    return {
      types: [
        "EdTech",
        "Government",
        "Mobile App",
        "SaaS",
        "Social",
        "E-commerce",
        "Healthcare",
        "Finance",
        "Entertainment",
        "Productivity",
        "Other",
      ],
    };
  }),
});
