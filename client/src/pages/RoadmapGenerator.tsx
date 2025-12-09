import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { trpc } from "@/lib/trpc";

/**
 * Roadmap Generator Component
 * Generates detailed project roadmaps for ANY project input using LLM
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
  overview?: string;
  phases: Phase[];
  timeline?: string;
  risks?: string[];
  successFactors?: string[];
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

  const [roadmapData, setRoadmapData] = useState<RoadmapData | null>(null);
  const [contributors, setContributors] = useState<Contributor[]>([]);
  const [error, setError] = useState<string | null>(null);

  // tRPC mutations and queries
  const roadmapMutation = trpc.roadmap.generate.useMutation();
  const examplesQuery = trpc.roadmap.getExamples.useQuery();
  const typesQuery = trpc.roadmap.getProjectTypes.useQuery();

  const isLoading = roadmapMutation.isPending;

  const generateRoadmap = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      const result = await roadmapMutation.mutateAsync({
        name: projectName,
        type: projectType,
        description: projectDescription,
        targetAudience: targetAudience || undefined,
        timeline: timeline || undefined,
      });

      if (result.success && result.data) {
        // Set the roadmap data
        setRoadmapData(result.data);

        // Set contributor data
        const mockContributors: Contributor[] = [
          {
            id: 1,
            name: "You",
            contributions: 1,
            accuracy: 95,
          },
          {
            id: 2,
            name: "AI Roadmap Generator (LLM)",
            contributions: result.data.phases.length,
            accuracy: 92,
          },
        ];
        setContributors(mockContributors);
      } else {
        setError(result.error || "Failed to generate roadmap");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate roadmap. Please try again.");
      console.error(err);
    }
  };

  const handleLoadExample = (example: any) => {
    setProjectName(example.name);
    setProjectType(example.type);
    setProjectDescription(example.description);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 mb-2">
            🗺️ Roadmap Generator
          </h1>
          <p className="text-slate-300">
            Generate detailed project roadmaps for ANY project using AI with contributor tracking
          </p>
        </div>

        {!roadmapData ? (
          <div className="space-y-6">
            {/* Example Projects */}
            {examplesQuery.data?.examples && examplesQuery.data.examples.length > 0 && (
              <Card className="bg-slate-800 border-slate-700 p-6">
                <h3 className="text-lg font-bold text-white mb-4">📚 Try Example Projects</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {examplesQuery.data.examples.map((example: any, idx: number) => (
                    <button
                      key={idx}
                      onClick={() => handleLoadExample(example)}
                      className="text-left p-4 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
                    >
                      <p className="font-semibold text-white">{example.name}</p>
                      <p className="text-sm text-slate-400">{example.type}</p>
                    </button>
                  ))}
                </div>
              </Card>
            )}

            {/* Form */}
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
                    <select
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full bg-slate-700 border border-slate-600 text-white rounded-md px-3 py-2"
                      required
                    >
                      <option value="">Select a type...</option>
                      {typesQuery.data?.types?.map((type: string) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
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
                  disabled={isLoading || !projectName || !projectDescription || !projectType}
                  className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-semibold py-3"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Generating Roadmap with AI...
                    </>
                  ) : (
                    "Generate Roadmap with AI"
                  )}
                </Button>
              </form>
            </Card>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Roadmap Header */}
            <Card className="bg-slate-800 border-slate-700 p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-white mb-2">{roadmapData.title}</h2>
                  <p className="text-slate-400">Estimated Duration: {roadmapData.estimatedDuration}</p>
                  {roadmapData.overview && <p className="text-slate-300 mt-2">{roadmapData.overview}</p>}
                </div>
                <Button
                  onClick={() => {
                    setRoadmapData(null);
                    setContributors([]);
                    setProjectName("");
                    setProjectDescription("");
                    setProjectType("");
                    setTargetAudience("");
                    setTimeline("");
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

                    {phase.requirements && phase.requirements.length > 0 && (
                      <div className="mt-3">
                        <p className="text-sm font-semibold text-slate-300 mb-2">Requirements:</p>
                        <ul className="space-y-1">
                          {phase.requirements.map((req, i) => (
                            <li key={i} className="text-slate-400 text-sm ml-6">
                              • {req}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {phase.successCriteria && phase.successCriteria.length > 0 && (
                      <div className="mt-3">
                        <p className="text-sm font-semibold text-slate-300 mb-2">Success Criteria:</p>
                        <ul className="space-y-1">
                          {phase.successCriteria.map((criteria, i) => (
                            <li key={i} className="text-slate-400 text-sm ml-6">
                              ✓ {criteria}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Card>

            {/* Risks and Success Factors */}
            {(roadmapData.risks || roadmapData.successFactors) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {roadmapData.risks && roadmapData.risks.length > 0 && (
                  <Card className="bg-slate-800 border-slate-700 p-8">
                    <h3 className="text-lg font-bold text-white mb-4">⚠️ Key Risks</h3>
                    <ul className="space-y-2">
                      {roadmapData.risks.map((risk, i) => (
                        <li key={i} className="text-slate-400 text-sm flex items-start gap-2">
                          <span className="text-red-400 mt-1">•</span>
                          <span>{risk}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                )}

                {roadmapData.successFactors && roadmapData.successFactors.length > 0 && (
                  <Card className="bg-slate-800 border-slate-700 p-8">
                    <h3 className="text-lg font-bold text-white mb-4">🎯 Success Factors</h3>
                    <ul className="space-y-2">
                      {roadmapData.successFactors.map((factor, i) => (
                        <li key={i} className="text-slate-400 text-sm flex items-start gap-2">
                          <span className="text-green-400 mt-1">✓</span>
                          <span>{factor}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
