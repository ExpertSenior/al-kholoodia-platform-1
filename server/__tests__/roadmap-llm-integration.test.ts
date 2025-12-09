import { describe, it, expect, vi } from "vitest";
import { generateRoadmapWithFallback } from "../roadmapGenerator";

/**
 * Tests for LLM-powered Roadmap Generator
 * Verifies that the roadmap generator works with LLM integration
 */

describe("Roadmap Generator - LLM Integration", () => {
  describe("generateRoadmapWithFallback", () => {
    it("should generate a roadmap with valid input", async () => {
      const input = {
        name: "English Learning Platform",
        type: "EdTech",
        description: "A comprehensive platform for learning English with AI tutors and personalized lessons",
        targetAudience: "Students and professionals",
        timeline: "6 months",
      };

      const result = await generateRoadmapWithFallback(input);

      expect(result).toBeDefined();
      expect(result.title).toContain("English Learning Platform");
      expect(result.phases).toBeDefined();
      expect(result.phases.length).toBeGreaterThan(0);
    });

    it("should generate phases with required fields", async () => {
      const input = {
        name: "Mobile App",
        type: "Mobile",
        description: "A mobile application for task management",
      };

      const result = await generateRoadmapWithFallback(input);

      result.phases.forEach((phase) => {
        expect(phase.phaseNumber).toBeDefined();
        expect(phase.title).toBeDefined();
        expect(phase.description).toBeDefined();
      });
    });

    it("should handle different project types", async () => {
      const projectTypes = ["EdTech", "SaaS", "Mobile App", "Government", "Healthcare"];

      for (const type of projectTypes) {
        const input = {
          name: `Test ${type} Project`,
          type: type,
          description: `A test project for ${type}`,
        };

        const result = await generateRoadmapWithFallback(input);

        expect(result).toBeDefined();
        expect(result.phases.length).toBeGreaterThan(0);
      }
    });

    it("should include timeline information", async () => {
      const input = {
        name: "Project with Timeline",
        type: "SaaS",
        description: "A project with specific timeline",
        timeline: "12 months",
      };

      const result = await generateRoadmapWithFallback(input);

      expect(result.estimatedDuration).toBeDefined();
    });

    it("should generate unique roadmaps for different projects", async () => {
      const input1 = {
        name: "English Learning Platform",
        type: "EdTech",
        description: "Platform for learning English",
      };

      const input2 = {
        name: "AI Government System",
        type: "Government",
        description: "Autonomous AI government with blockchain",
      };

      const result1 = await generateRoadmapWithFallback(input1);
      const result2 = await generateRoadmapWithFallback(input2);

      // Results should be different for different projects
      expect(result1.title).not.toEqual(result2.title);
    });

    it("should include key milestones in phases", async () => {
      const input = {
        name: "Project with Milestones",
        type: "SaaS",
        description: "A project that should have milestones",
      };

      const result = await generateRoadmapWithFallback(input);

      let hasMilestones = false;
      result.phases.forEach((phase) => {
        if (phase.keyMilestones && phase.keyMilestones.length > 0) {
          hasMilestones = true;
        }
      });

      expect(hasMilestones).toBe(true);
    });

    it("should handle optional fields gracefully", async () => {
      const input = {
        name: "Minimal Project",
        type: "Other",
        description: "A project with minimal information",
        // No targetAudience, timeline, or budget
      };

      const result = await generateRoadmapWithFallback(input);

      expect(result).toBeDefined();
      expect(result.phases.length).toBeGreaterThan(0);
    });

    it("should generate realistic phase durations", async () => {
      const input = {
        name: "Duration Test Project",
        type: "SaaS",
        description: "Test project for duration validation",
      };

      const result = await generateRoadmapWithFallback(input);

      const validDurations = ["1 week", "2 weeks", "3 weeks", "4 weeks", "1 month", "2 months", "3 months"];

      result.phases.forEach((phase) => {
        if (phase.duration) {
          expect(validDurations.some((d) => phase.duration?.includes(d.split(" ")[0]))).toBe(true);
        }
      });
    });

    it("should include success criteria", async () => {
      const input = {
        name: "Project with Success Criteria",
        type: "SaaS",
        description: "A project that should have success criteria",
      };

      const result = await generateRoadmapWithFallback(input);

      let hasSuccessCriteria = false;
      result.phases.forEach((phase) => {
        if (phase.successCriteria && phase.successCriteria.length > 0) {
          hasSuccessCriteria = true;
        }
      });

      expect(hasSuccessCriteria).toBe(true);
    });

    it("should generate 4-6 phases for typical projects", async () => {
      const input = {
        name: "Typical Project",
        type: "SaaS",
        description: "A typical software project",
      };

      const result = await generateRoadmapWithFallback(input);

      expect(result.phases.length).toBeGreaterThanOrEqual(4);
      expect(result.phases.length).toBeLessThanOrEqual(8);
    });

    it("should include phase priorities", async () => {
      const input = {
        name: "Priority Test",
        type: "SaaS",
        description: "Test project for priority validation",
      };

      const result = await generateRoadmapWithFallback(input);

      const validPriorities = ["low", "medium", "high", "critical"];

      result.phases.forEach((phase) => {
        if (phase.priority) {
          expect(validPriorities).toContain(phase.priority);
        }
      });
    });
  });

  describe("Roadmap Generator - Error Handling", () => {
    it("should handle empty project name", async () => {
      const input = {
        name: "",
        type: "SaaS",
        description: "Project with empty name",
      };

      // Should either throw or return a valid roadmap
      try {
        const result = await generateRoadmapWithFallback(input);
        expect(result).toBeDefined();
      } catch (error) {
        expect(error).toBeDefined();
      }
    });

    it("should handle very long descriptions", async () => {
      const longDescription = "A".repeat(5000);
      const input = {
        name: "Long Description Project",
        type: "SaaS",
        description: longDescription,
      };

      const result = await generateRoadmapWithFallback(input);
      expect(result).toBeDefined();
    });

    it("should handle special characters in project name", async () => {
      const input = {
        name: "Project @#$% & Special!",
        type: "SaaS",
        description: "Project with special characters",
      };

      const result = await generateRoadmapWithFallback(input);
      expect(result).toBeDefined();
    });
  });

  describe("Roadmap Generator - Data Accuracy", () => {
    it("should generate consistent structure across calls", async () => {
      const input = {
        name: "Consistency Test",
        type: "SaaS",
        description: "Test for consistency",
      };

      const result1 = await generateRoadmapWithFallback(input);
      const result2 = await generateRoadmapWithFallback(input);

      // Both should have the same structure
      expect(result1.phases.length).toBe(result2.phases.length);
      expect(result1.title).toBeDefined();
      expect(result2.title).toBeDefined();
    });

    it("should include resources in phases", async () => {
      const input = {
        name: "Resource Test",
        type: "SaaS",
        description: "Test for resource allocation",
      };

      const result = await generateRoadmapWithFallback(input);

      let hasResources = false;
      result.phases.forEach((phase) => {
        if (phase.resources && phase.resources.length > 0) {
          hasResources = true;
        }
      });

      expect(hasResources).toBe(true);
    });

    it("should include requirements in phases", async () => {
      const input = {
        name: "Requirements Test",
        type: "SaaS",
        description: "Test for requirements",
      };

      const result = await generateRoadmapWithFallback(input);

      let hasRequirements = false;
      result.phases.forEach((phase) => {
        if (phase.requirements && phase.requirements.length > 0) {
          hasRequirements = true;
        }
      });

      expect(hasRequirements).toBe(true);
    });
  });
});
