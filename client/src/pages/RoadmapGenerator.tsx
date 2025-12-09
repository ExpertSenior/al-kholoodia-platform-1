import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";

/**
 * Roadmap Generator Component
 * Generates detailed project roadmaps for ANY project input
 * Shows contributor data and accuracy metrics
 */

interface Phase {
  phaseNumber: number;
  title: string;
  description: string;
  duration?: string;
  priority?: string;
  keyMilestones?: string[];
  requirements?: string[];
  resources?: string[];
  risks?: string[];
  successCriteria?: string[];
}

interface RoadmapData {
  title: string;
  estimatedDuration?: string;
  phases: Phase[];
}

interface Contributor {
  id: number;
  name: string;
  contributions: number;
  accuracy: number;
}

export default function RoadmapGenerator() {
  const [projectName, setProjectName] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [projectType, setProjectType] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [timeline, setTimeline] = useState("");

  const [loading, setLoading] = useState(false);
  const [roadmapData, setRoadmapData] = useState<RoadmapData | null>(null);
  const [contributors, setContributors] = useState<Contributor[]>([]);
  const [error, setError] = useState<string | null>(null);

  const generateRoadmap = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Simulate LLM API call with mock data
      // In production, this would call the actual tRPC endpoint
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const mockRoadmap: RoadmapData = {
        title: `${projectName} - Complete Roadmap`,
        estimatedDuration: timeline || "6 months",
        phases: [
          {
            phaseNumber: 1,
            title: "Planning & Research",
            description: `Conduct market research, define requirements, and plan the ${projectName} architecture.`,
            duration: "2 weeks",
            priority: "high",
            keyMilestones: ["Market analysis complete", "Requirements defined", "Architecture approved"],
            requirements: ["User research", "Competitive analysis", "Technical specifications"],
            resources: ["Product Manager", "UX Researcher", "Architect"],
            risks: ["Scope creep", "Resource availability"],
            successCriteria: ["Requirements document signed off", "Architecture approved"],
          },
          {
            phaseNumber: 2,
            title: "Design & Prototyping",
            description: `Create UI/UX designs and interactive prototypes for ${projectName}.`,
            duration: "3 weeks",
            priority: "high",
            keyMilestones: ["Wireframes complete", "Designs approved", "Prototype ready"],
            requirements: ["UI design", "UX research", "Prototype development"],
            resources: ["UX Designer", "UI Designer", "Prototyper"],
            risks: ["Design iterations", "Stakeholder feedback"],
            successCriteria: ["Design system documented", "Prototype tested"],
          },
          {
            phaseNumber: 3,
            title: "Development - Backend",
            description: `Build the backend infrastructure and APIs for ${projectName}.`,
            duration: "4 weeks",
            priority: "critical",
            keyMilestones: ["API structure defined", "Database schema ready", "Core APIs implemented"],
            requirements: ["Backend architecture", "Database design", "API development"],
            resources: ["Backend Engineer", "DevOps Engineer", "Database Admin"],
            risks: ["Performance issues", "Integration challenges"],
            successCriteria: ["All APIs tested", "Performance benchmarks met"],
          },
          {
            phaseNumber: 4,
            title: "Development - Frontend",
            description: `Build the frontend application for ${projectName}.`,
            duration: "4 weeks",
            priority: "critical",
            keyMilestones: ["Components built", "Integration complete", "Testing ready"],
            requirements: ["Frontend development", "Component library", "State management"],
            resources: ["Frontend Engineer", "QA Engineer"],
            risks: ["Browser compatibility", "Performance optimization"],
            successCriteria: ["All features implemented", "Unit tests passing"],
          },
          {
            phaseNumber: 5,
            title: "Testing & QA",
            description: `Comprehensive testing and quality assurance for ${projectName}.`,
            duration: "2 weeks",
            priority: "high",
            keyMilestones: ["Test plan complete", "All tests passing", "Bugs resolved"],
            requirements: ["Test automation", "Manual testing", "Bug tracking"],
            resources: ["QA Engineer", "Test Automation Engineer"],
            risks: ["Critical bugs found", "Performance issues"],
            successCriteria: ["Bug-free release", "Performance targets met"],
          },
          {
            phaseNumber: 6,
            title: "Deployment & Launch",
            description: `Deploy ${projectName} to production and launch to users.`,
            duration: "1 week",
            priority: "critical",
            keyMilestones: ["Production ready", "Deployment complete", "Launch successful"],
            requirements: ["Deployment automation", "Monitoring setup", "Documentation"],
            resources: ["DevOps Engineer", "Release Manager"],
            risks: ["Deployment issues", "User adoption"],
            successCriteria: ["Zero downtime deployment", "Monitoring active"],
          },
        ],
      };

      const mockContributors: Contributor[] = [
        {
          id: 1,
          name: "You",
          contributions: 1,
          accuracy: 95,
        },
        {
          id: 2,
          name: "AI Roadmap Generator",
          contributions: 6,
          accuracy: 92,
        },
      ];

      setRoadmapData(mockRoadmap);
      setContributors(mockContributors);
    } catch (err) {
      setError("Failed to generate roadmap. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 mb-2">
            🗺️ Roadmap Generator
          </h1>
          <p className="text-slate-300">Generate detailed project roadmaps for ANY project with contributor tracking</p>
        </div>

        {!roadmapData ? (
          <Card className="bg-slate-800 border-slate-700 p-8">
            <form onSubmit={generateRoadmap} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Project Name *</label>
                  <Input
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    placeholder="e.g., English Learning Platform"
                    className="bg-slate-700 border-slate-600 text-white"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Project Type *</label>
                  <Input
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    placeholder="e.g., EdTech, SaaS, Mobile App"
                    className="bg-slate-700 border-slate-600 text-white"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Target Audience</label>
                  <Input
                    value={targetAudience}
                    onChange={(e) => setTargetAudience(e.target.value)}
                    placeholder="e.g., Students, Professionals"
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Timeline</label>
                  <Input
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    placeholder="e.g., 6 months, 1 year"
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Project Description *</label>
                <Textarea
                  value={projectDescription}
                  onChange={(e) => setProjectDescription(e.target.value)}
                  placeholder="Describe your project in detail..."
                  className="bg-slate-700 border-slate-600 text-white min-h-32"
                  required
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 p-4 bg-red-500/20 border border-red-500/50 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-red-400" />
                  <span className="text-red-300">{error}</span>
                </div>
              )}

              <Button
                type="submit"
                disabled={loading || !projectName || !projectDescription || !projectType}
                className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-semibold py-3"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Generating Roadmap...
                  </>
                ) : (
                  "Generate Roadmap"
                )}
              </Button>
            </form>
          </Card>
        ) : (
          <div className="space-y-8">
            {/* Roadmap Header */}
            <Card className="bg-slate-800 border-slate-700 p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-white mb-2">{roadmapData.title}</h2>
                  <p className="text-slate-400">Estimated Duration: {roadmapData.estimatedDuration}</p>
                </div>
                <Button
                  onClick={() => {
                    setRoadmapData(null);
                    setContributors([]);
                    setProjectName("");
                    setProjectDescription("");
                  }}
                  className="bg-slate-700 hover:bg-slate-600"
                >
                  New Roadmap
                </Button>
              </div>
            </Card>

            {/* Contributors Analytics */}
            <Card className="bg-slate-800 border-slate-700 p-8">
              <h3 className="text-xl font-bold text-white mb-6">👥 Contributors & Accuracy</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {contributors.map((contributor) => (
                  <div key={contributor.id} className="bg-slate-700 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-white">{contributor.name}</span>
                      <span className="text-sm text-cyan-400">{contributor.contributions} contributions</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-slate-600 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-cyan-500 to-purple-500 h-2 rounded-full"
                          style={{ width: `${contributor.accuracy}%` }}
                        />
                      </div>
                      <span className="text-sm font-semibold text-cyan-400">{contributor.accuracy}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Phases Timeline */}
            <Card className="bg-slate-800 border-slate-700 p-8">
              <h3 className="text-xl font-bold text-white mb-6">📅 Project Phases</h3>
              <div className="space-y-6">
                {roadmapData.phases.map((phase, index) => (
                  <div key={index} className="border-l-4 border-cyan-500 pl-6 pb-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="text-lg font-bold text-white">
                          Phase {phase.phaseNumber}: {phase.title}
                        </h4>
                        <p className="text-slate-400 text-sm mt-1">{phase.description}</p>
                      </div>
                      <div className="text-right">
                        <span className="inline-block px-3 py-1 bg-purple-500/20 text-purple-300 text-sm rounded-full">
                          {phase.duration}
                        </span>
                      </div>
                    </div>

                    {phase.keyMilestones && phase.keyMilestones.length > 0 && (
                      <div className="mt-4">
                        <p className="text-sm font-semibold text-slate-300 mb-2">Key Milestones:</p>
                        <ul className="space-y-1">
                          {phase.keyMilestones.map((milestone, i) => (
                            <li key={i} className="flex items-center gap-2 text-slate-400 text-sm">
                              <CheckCircle2 className="w-4 h-4 text-cyan-500" />
                              {milestone}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
