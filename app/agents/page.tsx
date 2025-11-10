"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Search, Plus, Settings, Play, BarChart3, Headphones, Volume2, Edit, Trash2, Copy } from "lucide-react"

export default function AgentsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedAgent, setSelectedAgent] = useState(null)
  const [showCreateModal, setShowCreateModal] = useState(false)

  const agents = [
    {
      id: "AGT-001",
      name: "Reception Assistant",
      status: "active",
      voice: "Sarah - Professional Female",
      language: "English (US)",
      callsHandled: 1247,
      successRate: 94.2,
      avgDuration: "3:45",
      specialty: "Appointment Booking",
      prompt:
        "You are a professional medical receptionist. Help patients schedule appointments, provide basic information, and transfer calls when needed.",
      isActive: true,
    },
    {
      id: "AGT-002",
      name: "Prescription Refill Bot",
      status: "active",
      voice: "Michael - Calm Male",
      language: "English (US)",
      callsHandled: 892,
      successRate: 97.8,
      avgDuration: "2:12",
      specialty: "Prescription Management",
      prompt:
        "You help patients with prescription refills. Verify patient information, check refill eligibility, and process requests efficiently.",
      isActive: true,
    },
    {
      id: "AGT-003",
      name: "Test Results Assistant",
      status: "training",
      voice: "Emma - Empathetic Female",
      language: "English (US)",
      callsHandled: 234,
      successRate: 89.1,
      avgDuration: "4:56",
      specialty: "Test Results",
      prompt:
        "You provide test results to patients with care and empathy. Explain results clearly and schedule follow-up appointments when needed.",
      isActive: false,
    },
    {
      id: "AGT-004",
      name: "Insurance Verification",
      status: "active",
      voice: "David - Professional Male",
      language: "English (US)",
      callsHandled: 567,
      successRate: 91.5,
      avgDuration: "5:23",
      specialty: "Insurance & Billing",
      prompt:
        "You assist patients with insurance verification, billing questions, and payment arrangements. Be helpful and understanding.",
      isActive: true,
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-700 border-green-200"
      case "training":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      case "inactive":
        return "bg-gray-100 text-gray-700 border-gray-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const filteredAgents = agents.filter(
    (agent) =>
      agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agent.specialty.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">AI Agent Management</h1>
          <p className="text-gray-600">Configure and monitor your AI voice agents</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setShowCreateModal(true)} className="bg-blue-600 hover:bg-blue-700 text-white">
            <Plus className="w-4 h-4 mr-2" />
            Create Agent
          </Button>
          <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent">
            <Settings className="w-4 h-4 mr-2" />
            Global Settings
          </Button>
        </div>
      </div>

      {/* Search and Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <Card className="lg:col-span-1 border-gray-200 bg-white">
          <CardContent className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search agents..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-200 bg-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Agents</p>
                <p className="text-2xl font-bold text-gray-900">3</p>
              </div>
              <Headphones className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-200 bg-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Calls</p>
                <p className="text-2xl font-bold text-gray-900">2,940</p>
              </div>
              <BarChart3 className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-200 bg-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg Success Rate</p>
                <p className="text-2xl font-bold text-gray-900">93.1%</p>
              </div>
              <BarChart3 className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Agents Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredAgents.map((agent) => (
          <Card
            key={agent.id}
            className="border-gray-200 bg-white hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => setSelectedAgent(agent)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Headphones className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-semibold text-gray-900">{agent.name}</CardTitle>
                    <p className="text-sm text-gray-600">{agent.specialty}</p>
                  </div>
                </div>
                <Badge className={getStatusColor(agent.status)}>{agent.status}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Calls Handled</p>
                  <p className="font-semibold text-gray-900">{agent.callsHandled.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-gray-600">Success Rate</p>
                  <p className="font-semibold text-green-600">{agent.successRate}%</p>
                </div>
                <div>
                  <p className="text-gray-600">Avg Duration</p>
                  <p className="font-semibold text-gray-900">{agent.avgDuration}</p>
                </div>
                <div>
                  <p className="text-gray-600">Voice</p>
                  <p className="font-semibold text-gray-900">{agent.voice.split(" - ")[0]}</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                <div className="flex items-center gap-2">
                  <Switch checked={agent.isActive} />
                  <span className="text-sm text-gray-600">Active</span>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" className="text-gray-400 hover:text-blue-600">
                    <Play className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-gray-400 hover:text-blue-600">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-gray-400 hover:text-red-600">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Agent Detail Modal */}
      {selectedAgent && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="bg-white border-gray-200 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-xl font-bold text-gray-900">{selectedAgent.name}</CardTitle>
                <p className="text-sm text-gray-600">
                  {selectedAgent.id} • {selectedAgent.specialty}
                </p>
              </div>
              <Button
                variant="ghost"
                onClick={() => setSelectedAgent(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </Button>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Agent Configuration</h3>
                    <div className="space-y-3">
                      <div>
                        <Label htmlFor="agent-name" className="text-sm text-gray-700">
                          Agent Name
                        </Label>
                        <Input
                          id="agent-name"
                          value={selectedAgent.name}
                          className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <Label htmlFor="voice-select" className="text-sm text-gray-700">
                          Voice Selection
                        </Label>
                        <Select>
                          <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                            <SelectValue placeholder={selectedAgent.voice} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="sarah">Sarah - Professional Female</SelectItem>
                            <SelectItem value="michael">Michael - Calm Male</SelectItem>
                            <SelectItem value="emma">Emma - Empathetic Female</SelectItem>
                            <SelectItem value="david">David - Professional Male</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="language-select" className="text-sm text-gray-700">
                          Language
                        </Label>
                        <Select>
                          <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                            <SelectValue placeholder={selectedAgent.language} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="en-us">English (US)</SelectItem>
                            <SelectItem value="en-uk">English (UK)</SelectItem>
                            <SelectItem value="es-us">Spanish (US)</SelectItem>
                            <SelectItem value="fr-ca">French (Canada)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Performance Metrics</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Calls Handled:</span>
                        <span className="text-sm font-semibold text-gray-900">
                          {selectedAgent.callsHandled.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Success Rate:</span>
                        <span className="text-sm font-semibold text-green-600">{selectedAgent.successRate}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Avg Duration:</span>
                        <span className="text-sm font-semibold text-gray-900">{selectedAgent.avgDuration}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Status:</span>
                        <Badge className={getStatusColor(selectedAgent.status)}>{selectedAgent.status}</Badge>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Voice Preview</h3>
                    <div className="flex items-center gap-2">
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                        <Play className="w-4 h-4 mr-2" />
                        Play Sample
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
                      >
                        <Volume2 className="w-4 h-4 mr-2" />
                        Test Voice
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">System Prompt</h3>
                <Textarea
                  value={selectedAgent.prompt}
                  rows={4}
                  className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  placeholder="Enter the system prompt for this agent..."
                />
              </div>

              <div className="flex gap-2 pt-4 border-t border-gray-200">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Settings className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
                <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent">
                  <Copy className="w-4 h-4 mr-2" />
                  Duplicate Agent
                </Button>
                <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  View Analytics
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Create Agent Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="bg-white border-gray-200 w-full max-w-2xl">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-xl font-bold text-gray-900">Create New Agent</CardTitle>
                <p className="text-sm text-gray-600">Configure your new AI voice agent</p>
              </div>
              <Button
                variant="ghost"
                onClick={() => setShowCreateModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="new-agent-name" className="text-sm text-gray-700">
                    Agent Name
                  </Label>
                  <Input
                    id="new-agent-name"
                    placeholder="e.g., Appointment Scheduler"
                    className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <Label htmlFor="new-specialty" className="text-sm text-gray-700">
                    Specialty
                  </Label>
                  <Select>
                    <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                      <SelectValue placeholder="Select specialty" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="appointments">Appointment Booking</SelectItem>
                      <SelectItem value="prescriptions">Prescription Management</SelectItem>
                      <SelectItem value="results">Test Results</SelectItem>
                      <SelectItem value="billing">Insurance & Billing</SelectItem>
                      <SelectItem value="general">General Inquiry</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="new-voice" className="text-sm text-gray-700">
                    Voice
                  </Label>
                  <Select>
                    <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                      <SelectValue placeholder="Select voice" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sarah">Sarah - Professional Female</SelectItem>
                      <SelectItem value="michael">Michael - Calm Male</SelectItem>
                      <SelectItem value="emma">Emma - Empathetic Female</SelectItem>
                      <SelectItem value="david">David - Professional Male</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="new-language" className="text-sm text-gray-700">
                    Language
                  </Label>
                  <Select>
                    <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                      <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en-us">English (US)</SelectItem>
                      <SelectItem value="en-uk">English (UK)</SelectItem>
                      <SelectItem value="es-us">Spanish (US)</SelectItem>
                      <SelectItem value="fr-ca">French (Canada)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="new-prompt" className="text-sm text-gray-700">
                  System Prompt
                </Label>
                <Textarea
                  id="new-prompt"
                  rows={4}
                  className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  placeholder="Enter the system prompt that defines how this agent should behave..."
                />
              </div>

              <div className="flex items-center space-x-2">
                <Switch id="new-active" />
                <Label htmlFor="new-active" className="text-sm text-gray-700">
                  Activate agent immediately
                </Label>
              </div>

              <div className="flex gap-2 pt-4 border-t border-gray-200">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Agent
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowCreateModal(false)}
                  className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
                >
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
