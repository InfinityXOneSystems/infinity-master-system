import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Mail, MessageSquare, Phone, Send, Users, TrendingUp, Clock, CheckCircle } from "lucide-react";

export default function Messaging() {
  const [selectedType, setSelectedType] = useState<"email" | "sms" | "phone">("email");

  // Mock campaigns data
  const campaigns = [
    {
      id: 1,
      name: "Welcome Campaign",
      type: "email",
      status: "active",
      sentCount: 245,
      deliveredCount: 238,
      responseCount: 45,
      responseRate: "18.4%",
    },
    {
      id: 2,
      name: "Weekly Market Update",
      type: "sms",
      status: "active",
      sentCount: 189,
      deliveredCount: 185,
      responseCount: 32,
      responseRate: "17.3%",
    },
    {
      id: 3,
      name: "Investment Opportunity Alert",
      type: "phone",
      status: "paused",
      sentCount: 0,
      deliveredCount: 0,
      responseCount: 0,
      responseRate: "0%",
    },
    {
      id: 4,
      name: "Prediction Accuracy Milestone",
      type: "email",
      status: "completed",
      sentCount: 1250,
      deliveredCount: 1205,
      responseCount: 156,
      responseRate: "12.9%",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#001a33] via-[#002b4d] to-[#003d1a] text-white">
      {/* Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-br from-blue-500/20 to-transparent blur-3xl" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-green-500/20 to-transparent blur-3xl" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-4">
            Proactive Messaging
          </h1>
          <p className="text-xl text-gray-300">
            Automated SMS, Email, and Phone campaigns powered by AI
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card className="bg-white/5 border-white/10">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-400 flex items-center gap-2">
                <Send className="w-4 h-4" />
                Total Sent
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">1,684</div>
              <p className="text-xs text-green-400 mt-1">+12% from last week</p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-400 flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                Delivered
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">1,628</div>
              <p className="text-xs text-blue-400 mt-1">96.7% delivery rate</p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-400 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Responses
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">233</div>
              <p className="text-xs text-purple-400 mt-1">14.3% response rate</p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-400 flex items-center gap-2">
                <Users className="w-4 h-4" />
                Active Campaigns
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">2</div>
              <p className="text-xs text-yellow-400 mt-1">1 paused, 1 completed</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="campaigns" className="space-y-6">
          <TabsList className="bg-white/5 border border-white/10">
            <TabsTrigger value="campaigns" className="data-[state=active]:bg-green-500 data-[state=active]:text-black">
              Campaigns
            </TabsTrigger>
            <TabsTrigger value="create" className="data-[state=active]:bg-green-500 data-[state=active]:text-black">
              Create New
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-green-500 data-[state=active]:text-black">
              Analytics
            </TabsTrigger>
          </TabsList>

          {/* Campaigns List */}
          <TabsContent value="campaigns">
            <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-white">All Campaigns</CardTitle>
                <CardDescription className="text-gray-400">
                  Manage your automated messaging campaigns
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {campaigns.map((campaign) => (
                    <div
                      key={campaign.id}
                      className="p-4 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          {campaign.type === "email" && <Mail className="w-5 h-5 text-blue-400" />}
                          {campaign.type === "sms" && <MessageSquare className="w-5 h-5 text-green-400" />}
                          {campaign.type === "phone" && <Phone className="w-5 h-5 text-purple-400" />}
                          <div>
                            <h4 className="text-white font-medium">{campaign.name}</h4>
                            <p className="text-xs text-gray-400 capitalize">{campaign.type} Campaign</p>
                          </div>
                        </div>
                        <Badge
                          className={
                            campaign.status === "active"
                              ? "bg-green-500/20 border-green-500 text-green-400"
                              : campaign.status === "paused"
                              ? "bg-yellow-500/20 border-yellow-500 text-yellow-400"
                              : "bg-gray-500/20 border-gray-500 text-gray-400"
                          }
                        >
                          {campaign.status}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-gray-400 text-xs mb-1">Sent</p>
                          <p className="text-white font-semibold">{campaign.sentCount}</p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-xs mb-1">Delivered</p>
                          <p className="text-white font-semibold">{campaign.deliveredCount}</p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-xs mb-1">Responses</p>
                          <p className="text-white font-semibold">{campaign.responseCount}</p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-xs mb-1">Rate</p>
                          <p className="text-green-400 font-semibold">{campaign.responseRate}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Create New Campaign */}
          <TabsContent value="create">
            <Card className="bg-white/5 border-white/10 max-w-3xl mx-auto">
              <CardHeader>
                <CardTitle className="text-white">Create New Campaign</CardTitle>
                <CardDescription className="text-gray-400">
                  Set up automated messaging to your audience
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Campaign Type */}
                <div>
                  <label className="text-white text-sm mb-3 block">Campaign Type</label>
                  <div className="grid grid-cols-3 gap-3">
                    <button
                      onClick={() => setSelectedType("email")}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        selectedType === "email"
                          ? "border-blue-500 bg-blue-500/10"
                          : "border-white/10 bg-white/5 hover:bg-white/10"
                      }`}
                    >
                      <Mail className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                      <p className="text-white text-sm font-medium">Email</p>
                    </button>
                    <button
                      onClick={() => setSelectedType("sms")}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        selectedType === "sms"
                          ? "border-green-500 bg-green-500/10"
                          : "border-white/10 bg-white/5 hover:bg-white/10"
                      }`}
                    >
                      <MessageSquare className="w-6 h-6 text-green-400 mx-auto mb-2" />
                      <p className="text-white text-sm font-medium">SMS</p>
                    </button>
                    <button
                      onClick={() => setSelectedType("phone")}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        selectedType === "phone"
                          ? "border-purple-500 bg-purple-500/10"
                          : "border-white/10 bg-white/5 hover:bg-white/10"
                      }`}
                    >
                      <Phone className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                      <p className="text-white text-sm font-medium">Phone</p>
                    </button>
                  </div>
                </div>

                {/* Campaign Name */}
                <div>
                  <label className="text-white text-sm mb-2 block">Campaign Name</label>
                  <Input
                    placeholder="e.g., Weekly Market Update"
                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                  />
                </div>

                {/* Target Audience */}
                <div>
                  <label className="text-white text-sm mb-2 block">Target Audience</label>
                  <select className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-md text-white">
                    <option value="all">All Users</option>
                    <option value="new">New Users</option>
                    <option value="premium">Premium Users</option>
                    <option value="investors">Investors</option>
                    <option value="high_accuracy">High Accuracy Users (80%+)</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="text-white text-sm mb-2 block">Message</label>
                  <Textarea
                    placeholder={
                      selectedType === "email"
                        ? "Enter your email message..."
                        : selectedType === "sms"
                        ? "Enter your SMS message (160 characters max)..."
                        : "Enter your phone script..."
                    }
                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                    rows={6}
                  />
                </div>

                {/* Schedule */}
                <div>
                  <label className="text-white text-sm mb-2 block">Schedule</label>
                  <div className="grid grid-cols-2 gap-3">
                    <Input
                      type="date"
                      className="bg-white/5 border-white/10 text-white"
                    />
                    <Input
                      type="time"
                      className="bg-white/5 border-white/10 text-white"
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Button className="flex-1 bg-green-500 hover:bg-green-600 text-black">
                    <Send className="w-4 h-4 mr-2" />
                    Launch Campaign
                  </Button>
                  <Button variant="outline" className="border-white/10 text-white hover:bg-white/10">
                    Save Draft
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics */}
          <TabsContent value="analytics">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="bg-white/5 border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">Performance by Type</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Email</span>
                      <span className="text-white">15.2% response rate</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500" style={{ width: '15.2%' }} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">SMS</span>
                      <span className="text-white">17.3% response rate</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-green-500" style={{ width: '17.3%' }} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Phone</span>
                      <span className="text-white">0% (no campaigns yet)</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-purple-500" style={{ width: '0%' }} />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/5 border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">Best Performing Campaigns</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {campaigns
                    .sort((a, b) => parseFloat(b.responseRate) - parseFloat(a.responseRate))
                    .slice(0, 3)
                    .map((campaign) => (
                      <div key={campaign.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                        <div className="flex items-center gap-3">
                          {campaign.type === "email" && <Mail className="w-4 h-4 text-blue-400" />}
                          {campaign.type === "sms" && <MessageSquare className="w-4 h-4 text-green-400" />}
                          {campaign.type === "phone" && <Phone className="w-4 h-4 text-purple-400" />}
                          <span className="text-white text-sm">{campaign.name}</span>
                        </div>
                        <span className="text-green-400 font-semibold text-sm">{campaign.responseRate}</span>
                      </div>
                    ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
