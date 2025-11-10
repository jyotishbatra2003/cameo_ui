"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Search, Plus, Phone, BarChart3, Settings, Edit, Trash2, Copy, PhoneCall, MapPin, Users } from "lucide-react"

export default function PhoneNumbersPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedNumber, setSelectedNumber] = useState(null)
  const [showAddModal, setShowAddModal] = useState(false)

  const phoneNumbers = [
    {
      id: "PH-001",
      number: "+1 (555) 123-4567",
      type: "Local",
      location: "New York, NY",
      status: "active",
      assignedTo: "Reception Assistant",
      callsToday: 47,
      callsMonth: 1247,
      cost: "$12.50/month",
      features: ["SMS", "Voice", "Call Recording"],
    },
    {
      id: "PH-002",
      number: "+1 (555) 234-5678",
      type: "Toll-Free",
      location: "United States",
      status: "active",
      assignedTo: "Prescription Refill Bot",
      callsToday: 32,
      callsMonth: 892,
      cost: "$25.00/month",
      features: ["Voice", "Call Recording", "Analytics"],
    },
    {
      id: "PH-003",
      number: "+1 (555) 345-6789",
      type: "Local",
      location: "Los Angeles, CA",
      status: "active",
      assignedTo: "Test Results Assistant",
      callsToday: 18,
      callsMonth: 456,
      cost: "$12.50/month",
      features: ["SMS", "Voice"],
    },
    {
      id: "PH-004",
      number: "+1 (555) 456-7890",
      type: "International",
      location: "Toronto, ON",
      status: "inactive",
      assignedTo: "Unassigned",
      callsToday: 0,
      callsMonth: 23,
      cost: "$35.00/month",
      features: ["Voice", "International"],
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-700 border-green-200"
      case "inactive":
        return "bg-gray-100 text-gray-700 border-gray-200"
      case "suspended":
        return "bg-red-100 text-red-700 border-red-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Toll-Free":
        return "bg-blue-100 text-blue-700 border-blue-200"
      case "Local":
        return "bg-green-100 text-green-700 border-green-200"
      case "International":
        return "bg-purple-100 text-purple-700 border-purple-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const filteredNumbers = phoneNumbers.filter(
    (number) =>
      number.number.includes(searchTerm) ||
      number.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      number.assignedTo.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Phone Numbers</h1>
          <p className="text-gray-600">Manage your phone numbers and call routing</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setShowAddModal(true)} className="bg-blue-600 hover:bg-blue-700 text-white">
            <Plus className="w-4 h-4 mr-2" />
            Add Number
          </Button>
          <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent">
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </Button>
        </div>
      </div>

      {/* Search and Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <Card className="lg:col-span-2 border-gray-200 bg-white">
          <CardContent className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search phone numbers..."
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
                <p className="text-sm text-gray-600">Total Numbers</p>
                <p className="text-2xl font-bold text-gray-900">4</p>
              </div>
              <Phone className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-200 bg-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Numbers</p>
                <p className="text-2xl font-bold text-green-600">3</p>
              </div>
              <PhoneCall className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-200 bg-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Calls Today</p>
                <p className="text-2xl font-bold text-gray-900">97</p>
              </div>
              <BarChart3 className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Phone Numbers Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredNumbers.map((phoneNumber) => (
          <Card
            key={phoneNumber.id}
            className="border-gray-200 bg-white hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => setSelectedNumber(phoneNumber)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Phone className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-semibold text-gray-900">{phoneNumber.number}</CardTitle>
                    <p className="text-sm text-gray-600">{phoneNumber.assignedTo}</p>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <Badge className={getStatusColor(phoneNumber.status)}>{phoneNumber.status}</Badge>
                  <Badge className={getTypeColor(phoneNumber.type)}>{phoneNumber.type}</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{phoneNumber.location}</span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Today</p>
                  <p className="font-semibold text-gray-900">{phoneNumber.callsToday} calls</p>
                </div>
                <div>
                  <p className="text-gray-600">This Month</p>
                  <p className="font-semibold text-gray-900">{phoneNumber.callsMonth} calls</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                <span className="text-sm font-medium text-gray-900">{phoneNumber.cost}</span>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" className="text-gray-400 hover:text-blue-600">
                    <BarChart3 className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-gray-400 hover:text-blue-600">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-gray-400 hover:text-red-600">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="flex flex-wrap gap-1">
                {phoneNumber.features.map((feature) => (
                  <Badge key={feature} className="bg-gray-100 text-gray-700 border-gray-200 text-xs">
                    {feature}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Phone Number Detail Modal */}
      {selectedNumber && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="bg-white border-gray-200 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-xl font-bold text-gray-900">{selectedNumber.number}</CardTitle>
                <p className="text-sm text-gray-600">
                  {selectedNumber.id} • {selectedNumber.location}
                </p>
              </div>
              <Button
                variant="ghost"
                onClick={() => setSelectedNumber(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </Button>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Number Details</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Number:</span>
                        <span className="text-gray-900 font-medium">{selectedNumber.number}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Type:</span>
                        <Badge className={getTypeColor(selectedNumber.type)}>{selectedNumber.type}</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Location:</span>
                        <span className="text-gray-900">{selectedNumber.location}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Status:</span>
                        <Badge className={getStatusColor(selectedNumber.status)}>{selectedNumber.status}</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Monthly Cost:</span>
                        <span className="text-gray-900 font-medium">{selectedNumber.cost}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Usage Statistics</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Calls Today:</span>
                        <span className="text-gray-900 font-medium">{selectedNumber.callsToday}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Calls This Month:</span>
                        <span className="text-gray-900 font-medium">{selectedNumber.callsMonth}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Assigned To:</span>
                        <span className="text-gray-900 font-medium">{selectedNumber.assignedTo}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Features</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedNumber.features.map((feature) => (
                        <Badge key={feature} className="bg-blue-100 text-blue-700 border-blue-200">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 pt-4 border-t border-gray-200">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Number
                </Button>
                <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent">
                  <Copy className="w-4 h-4 mr-2" />
                  Copy Number
                </Button>
                <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  View Analytics
                </Button>
                <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent">
                  <Users className="w-4 h-4 mr-2" />
                  Reassign
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Add Number Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="bg-white border-gray-200 w-full max-w-2xl">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-xl font-bold text-gray-900">Add Phone Number</CardTitle>
                <p className="text-sm text-gray-600">Purchase or port a new phone number</p>
              </div>
              <Button
                variant="ghost"
                onClick={() => setShowAddModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="number-type" className="text-sm text-gray-700">
                    Number Type
                  </Label>
                  <Select>
                    <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="local">Local Number</SelectItem>
                      <SelectItem value="tollfree">Toll-Free Number</SelectItem>
                      <SelectItem value="international">International Number</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="area-code" className="text-sm text-gray-700">
                    Area Code / Region
                  </Label>
                  <Input
                    id="area-code"
                    placeholder="e.g., 555 or New York"
                    className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="assign-to" className="text-sm text-gray-700">
                  Assign To
                </Label>
                <Select>
                  <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                    <SelectValue placeholder="Select agent or department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="reception">Reception Assistant</SelectItem>
                    <SelectItem value="prescription">Prescription Refill Bot</SelectItem>
                    <SelectItem value="results">Test Results Assistant</SelectItem>
                    <SelectItem value="insurance">Insurance Verification</SelectItem>
                    <SelectItem value="unassigned">Leave Unassigned</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-sm text-gray-700 mb-2 block">Features</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="sms" className="rounded border-gray-300" defaultChecked />
                    <Label htmlFor="sms" className="text-sm text-gray-700">
                      SMS Support
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="recording" className="rounded border-gray-300" defaultChecked />
                    <Label htmlFor="recording" className="text-sm text-gray-700">
                      Call Recording
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="analytics" className="rounded border-gray-300" defaultChecked />
                    <Label htmlFor="analytics" className="text-sm text-gray-700">
                      Advanced Analytics
                    </Label>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 pt-4 border-t border-gray-200">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Number
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowAddModal(false)}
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
