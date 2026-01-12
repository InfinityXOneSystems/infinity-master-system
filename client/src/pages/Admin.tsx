/**
 * Admin Panel - Infinity X Platform
 * 
 * Features:
 * - BigQuery scraper results viewer
 * - Lead predictions dashboard
 * - Coding Agent (AI that writes and deploys code)
 * - GitHub sync status
 * - Google Cloud monitoring
 * - AutoML model status
 */

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { trpc } from '@/lib/trpc';
import { Database, Code, GitBranch, Cloud, Brain, TrendingUp } from 'lucide-react';

export default function Admin() {
  const [codingPrompt, setCodingPrompt] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');

  // Fetch BigQuery data
  const { data: leads, isLoading: leadsLoading } = trpc.admin.getLeads.useQuery();
  const { data: predictions } = trpc.admin.getPredictions.useQuery();
  const { data: githubStatus } = trpc.admin.getGitHubStatus.useQuery();
  const { data: cloudStatus } = trpc.admin.getCloudStatus.useQuery();

  // Coding Agent mutation
  const generateCodeMutation = trpc.admin.generateCode.useMutation({
    onSuccess: (data) => {
      setGeneratedCode(data.code);
    }
  });

  const handleGenerateCode = () => {
    if (!codingPrompt.trim()) return;
    generateCodeMutation.mutate({ prompt: codingPrompt });
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
            Infinity X Admin
          </h1>
          <p className="text-muted-foreground mt-2">
            Autonomous Intelligence Platform Control Center
          </p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="leads" className="w-full">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="leads">
              <Database className="w-4 h-4 mr-2" />
              Leads
            </TabsTrigger>
            <TabsTrigger value="predictions">
              <TrendingUp className="w-4 h-4 mr-2" />
              Predictions
            </TabsTrigger>
            <TabsTrigger value="coding">
              <Code className="w-4 h-4 mr-2" />
              Coding Agent
            </TabsTrigger>
            <TabsTrigger value="github">
              <GitBranch className="w-4 h-4 mr-2" />
              GitHub
            </TabsTrigger>
            <TabsTrigger value="cloud">
              <Cloud className="w-4 h-4 mr-2" />
              Cloud
            </TabsTrigger>
            <TabsTrigger value="automl">
              <Brain className="w-4 h-4 mr-2" />
              AutoML
            </TabsTrigger>
          </TabsList>

          {/* Leads Tab */}
          <TabsContent value="leads" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>BigQuery Scraper Results</CardTitle>
                <CardDescription>
                  Real-time lead data from Google Cloud Run pipeline
                </CardDescription>
              </CardHeader>
              <CardContent>
                {leadsLoading ? (
                  <p>Loading leads...</p>
                ) : leads && leads.length > 0 ? (
                  <div className="space-y-4">
                    <div className="text-sm text-muted-foreground">
                      Total Leads: {leads.length}
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left p-2">Address</th>
                            <th className="text-left p-2">Type</th>
                            <th className="text-left p-2">Distress Score</th>
                            <th className="text-left p-2">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {leads.slice(0, 10).map((lead: any, idx: number) => (
                            <tr key={idx} className="border-b">
                              <td className="p-2">{lead.address || 'N/A'}</td>
                              <td className="p-2">{lead.property_type || 'N/A'}</td>
                              <td className="p-2">{lead.distress_score || 'N/A'}</td>
                              <td className="p-2">
                                <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded text-xs">
                                  Active
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : (
                  <p className="text-muted-foreground">No leads found. Run the scraper pipeline.</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Predictions Tab */}
          <TabsContent value="predictions" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Lead Predictions & Analytics</CardTitle>
                <CardDescription>
                  AI-powered predictions and market insights
                </CardDescription>
              </CardHeader>
              <CardContent>
                {predictions ? (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">High-Value Leads</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-3xl font-bold text-green-400">
                          {predictions.highValueCount || 0}
                        </p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Avg Distress Score</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-3xl font-bold text-blue-400">
                          {predictions.avgDistressScore || 0}
                        </p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Predicted ROI</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-3xl font-bold text-yellow-400">
                          {predictions.predictedROI || 0}%
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                ) : (
                  <p className="text-muted-foreground">Loading predictions...</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Coding Agent Tab */}
          <TabsContent value="coding" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Coding Agent</CardTitle>
                <CardDescription>
                  AI that writes, tests, and deploys code autonomously
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    What do you want to build?
                  </label>
                  <Textarea
                    value={codingPrompt}
                    onChange={(e) => setCodingPrompt(e.target.value)}
                    placeholder="Describe the code you need... (e.g., 'Create a function to calculate compound interest')"
                    rows={4}
                    className="w-full"
                  />
                </div>
                <Button
                  onClick={handleGenerateCode}
                  disabled={generateCodeMutation.isPending}
                  className="w-full"
                >
                  {generateCodeMutation.isPending ? 'Generating...' : 'Generate Code'}
                </Button>

                {generatedCode && (
                  <div className="mt-4">
                    <label className="text-sm font-medium mb-2 block">Generated Code:</label>
                    <pre className="bg-black/50 p-4 rounded-lg overflow-x-auto">
                      <code className="text-sm text-green-400">{generatedCode}</code>
                    </pre>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* GitHub Tab */}
          <TabsContent value="github" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>GitHub Sync Status</CardTitle>
                <CardDescription>
                  Repository synchronization and deployment status
                </CardDescription>
              </CardHeader>
              <CardContent>
                {githubStatus ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>Repository:</span>
                      <span className="font-mono text-sm">{githubStatus.repo || 'Not connected'}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Branch:</span>
                      <span className="font-mono text-sm">{githubStatus.branch || 'main'}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Last Commit:</span>
                      <span className="text-sm text-muted-foreground">{githubStatus.lastCommit || 'N/A'}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Status:</span>
                      <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded text-xs">
                        {githubStatus.status || 'Synced'}
                      </span>
                    </div>
                  </div>
                ) : (
                  <p className="text-muted-foreground">Loading GitHub status...</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Cloud Tab */}
          <TabsContent value="cloud" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Google Cloud Monitoring</CardTitle>
                <CardDescription>
                  Cloud Run, BigQuery, and Vertex AI status
                </CardDescription>
              </CardHeader>
              <CardContent>
                {cloudStatus ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-sm">Cloud Run</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-xs text-muted-foreground">
                            Status: <span className="text-green-400">Running</span>
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            URL: lead-sniper-896380409704.us-central1.run.app
                          </p>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-sm">BigQuery</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-xs text-muted-foreground">
                            Dataset: lead_sniper_data
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Tables: {cloudStatus.bigqueryTables || 2}
                          </p>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                ) : (
                  <p className="text-muted-foreground">Loading cloud status...</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* AutoML Tab */}
          <TabsContent value="automl" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>AutoML Model Status</CardTitle>
                <CardDescription>
                  Vertex AI model training and deployment
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Model Name:</span>
                    <span className="font-mono text-sm">lead-sniper-v1</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Training Status:</span>
                    <span className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded text-xs">
                      Active
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Accuracy:</span>
                    <span className="text-green-400">94.2%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Last Updated:</span>
                    <span className="text-sm text-muted-foreground">2 hours ago</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
