"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, Download, Play, Phone, Clock, DollarSign, Eye, MoreHorizontal } from "lucide-react"

export default function CallsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCall, setSelectedCall] = useState(null)

  const calls = [
    {
      id: "CALL-2025-001",
      dateTime: "2025-01-13 14:30",
      duration: "5:23",
      status: "completed",
      patient: "Sarah Johnson",
      agent: "AI Agent 1",
      type: "Appointment Booking",
      cost: "$2.45",
      transcript: "Patient called to schedule a routine check-up appointment...",
      outcome: "Appointment scheduled for Jan 20th",
    },
    {
      id: "CALL-2025-002",
      dateTime: "2025-01-13 13:15",
      duration: "3:12",
      status: "completed",
      patient: "Michael Chen",
      agent: "Dr. Smith",
      type: "Prescription Refill",
      cost: "$1.89",
      transcript: "Patient requesting refill for blood pressure medication...",
      outcome: "Prescription sent to pharmacy",
    },
    {
      id: "CALL-2025-003",
      dateTime: "2025-01-13 12:45",
      duration: "8:45",
      status: "active",
      patient: "Emily Davis",
      agent: "Nurse Johnson",
      type: "Test Results",
      cost: "$4.23",
      transcript: "Discussing lab results with patient...",
      outcome: "In progress",
    },
    {
      id: "CALL-2025-004",
      dateTime: "2025-01-13 11:20",
      duration: "2:34",
      status: "failed",
      patient: "Robert Wilson",
      agent: "AI Agent 2",
      type: "General Inquiry",
      cost: "$0.00",
      transcript: "Call dropped due to technical issues...",
      outcome: "Call failed - will retry",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-700 border-green-200"
      case "active":
        return "bg-blue-100 text-blue-700 border-blue-200"
      case "failed":
        return "bg-red-100 text-red-700 border-red-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const filteredCalls = calls.filter(
    (call) =>
      call.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
      call.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      call.type.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Call Management</h1>
          <p className="text-gray-600">Monitor and analyze patient communications</p>
        </div>
        <div className="flex gap-2">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">
            <Phone className="w-4 h-4 mr-2" />
            Start Call
          </Button>
          <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="border-gray-200 bg-white">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search calls..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <Select>
              <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="failed">Failed</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                <SelectValue placeholder="Agent" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Agents</SelectItem>
                <SelectItem value="ai1">AI Agent 1</SelectItem>
                <SelectItem value="ai2">AI Agent 2</SelectItem>
                <SelectItem value="dr-smith">Dr. Smith</SelectItem>
                <SelectItem value="nurse-johnson">Nurse Johnson</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent">
              <Filter className="w-4 h-4 mr-2" />
              More Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Calls Table */}
      <Card className="border-gray-200 bg-white">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900">Recent Calls</CardTitle>
          <p className="text-sm text-gray-600">All patient communications and interactions</p>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Call ID</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Date/Time</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Patient</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Type</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Duration</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Agent</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Cost</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCalls.map((call, index) => (
                  <tr
                    key={call.id}
                    className={`border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer ${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                    }`}
                    onClick={() => setSelectedCall(call)}
                  >
                    <td className="py-3 px-4 text-sm font-mono text-blue-600">{call.id}</td>
                    <td className="py-3 px-4 text-sm text-gray-900">{call.dateTime}</td>
                    <td className="py-3 px-4 text-sm font-medium text-gray-900">{call.patient}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{call.type}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1 text-sm text-gray-900">
                        <Clock className="w-3 h-3" />
                        {call.duration}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">{call.agent}</td>
                    <td className="py-3 px-4">
                      <Badge className={getStatusColor(call.status)}>{call.status}</Badge>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1 text-sm text-gray-900">
                        <DollarSign className="w-3 h-3" />
                        {call.cost.replace("$", "")}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" className="text-gray-400 hover:text-blue-600">
                          <Play className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="text-gray-400 hover:text-blue-600">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="text-gray-400 hover:text-gray-600">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Call Detail Modal */}
      {selectedCall && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="bg-white border-gray-200 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-xl font-bold text-gray-900">Call Details</CardTitle>
                <p className="text-sm text-gray-600 font-mono">{selectedCall.id}</p>
              </div>
              <Button
                variant="ghost"
                onClick={() => setSelectedCall(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </Button>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Call Information</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Patient:</span>
                        <span className="text-gray-900 font-medium">{selectedCall.patient}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Date/Time:</span>
                        <span className="text-gray-900">{selectedCall.dateTime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Duration:</span>
                        <span className="text-gray-900">{selectedCall.duration}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Agent:</span>
                        <span className="text-gray-900">{selectedCall.agent}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Cost:</span>
                        <span className="text-gray-900">{selectedCall.cost}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Status:</span>
                        <Badge className={getStatusColor(selectedCall.status)}>{selectedCall.status}</Badge>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Call Outcome</h3>
                    <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded-lg">{selectedCall.outcome}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Audio Controls</h3>
                    <div className="flex items-center gap-2">
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                        <Play className="w-4 h-4 mr-2" />
                        Play Recording
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">Call Transcript</h3>
                <div className="bg-gray-50 p-4 rounded-lg max-h-64 overflow-y-auto">
                  <p className="text-sm text-gray-900 leading-relaxed">{selectedCall.transcript}</p>
                </div>
              </div>

              <div className="flex gap-2 pt-4 border-t border-gray-200">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Eye className="w-4 h-4 mr-2" />
                  View Full Details
                </Button>
                <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent">
                  <Download className="w-4 h-4 mr-2" />
                  Export Call Data
                </Button>
                <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Back
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
