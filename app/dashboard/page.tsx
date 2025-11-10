"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Phone,
  PhoneCall,
  Clock,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Calendar,
  Users,
  Activity,
  PlayCircle,
  Crown,
  Shield,
  User,
} from "lucide-react"

export default function DashboardPage() {
  const [userRole] = useState("ClientAdmin") // This would come from auth context

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "SuperAdmin":
        return (
          <Badge className="bg-purple-100 text-purple-700 border-purple-200">
            <Crown className="w-3 h-3 mr-1" />
            SuperAdmin
          </Badge>
        )
      case "ClientAdmin":
        return (
          <Badge className="bg-blue-100 text-blue-700 border-blue-200">
            <Shield className="w-3 h-3 mr-1" />
            ClientAdmin
          </Badge>
        )
      case "Staff":
        return (
          <Badge className="bg-green-100 text-green-700 border-green-200">
            <User className="w-3 h-3 mr-1" />
            Staff
          </Badge>
        )
      default:
        return null
    }
  }

  const recentCalls = [
    {
      id: "CALL-001",
      patient: "Sarah Johnson",
      type: "Appointment Booking",
      duration: "3:45",
      status: "completed",
      time: "2 min ago",
      agent: "AI Agent 1",
    },
    {
      id: "CALL-002",
      patient: "Michael Chen",
      type: "Prescription Refill",
      duration: "2:12",
      status: "completed",
      time: "8 min ago",
      agent: "AI Agent 2",
    },
    {
      id: "CALL-003",
      patient: "Emily Davis",
      type: "General Inquiry",
      duration: "5:23",
      status: "active",
      time: "12 min ago",
      agent: "Dr. Smith",
    },
    {
      id: "CALL-004",
      patient: "Robert Wilson",
      type: "Test Results",
      duration: "4:56",
      status: "completed",
      time: "25 min ago",
      agent: "Nurse Johnson",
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

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-4">
          {getRoleBadge(userRole)}
          <div className="flex gap-2">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <PhoneCall className="w-4 h-4 mr-2" />
              Start Call
            </Button>
            <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent">
              <Calendar className="w-4 h-4 mr-2" />
              Schedule
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-gray-200 bg-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Calls</p>
                <p className="text-3xl font-bold text-gray-900">2,847</p>
                <div className="flex items-center mt-2">
                  <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                  <span className="text-sm text-green-600">+12.5%</span>
                  <span className="text-sm text-gray-500 ml-1">vs last month</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Phone className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-200 bg-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Calls</p>
                <p className="text-3xl font-bold text-gray-900">23</p>
                <div className="flex items-center mt-2">
                  <Activity className="w-4 h-4 text-blue-600 mr-1" />
                  <span className="text-sm text-blue-600">Live</span>
                  <span className="text-sm text-gray-500 ml-1">right now</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <PhoneCall className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-200 bg-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Minutes</p>
                <p className="text-3xl font-bold text-gray-900">18,492</p>
                <div className="flex items-center mt-2">
                  <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                  <span className="text-sm text-green-600">+8.2%</span>
                  <span className="text-sm text-gray-500 ml-1">vs last month</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-200 bg-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Spend</p>
                <p className="text-3xl font-bold text-gray-900">$4,892</p>
                <div className="flex items-center mt-2">
                  <TrendingDown className="w-4 h-4 text-red-600 mr-1" />
                  <span className="text-sm text-red-600">-3.1%</span>
                  <span className="text-sm text-gray-500 ml-1">vs last month</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Call Trends Chart */}
        <Card className="lg:col-span-2 border-gray-200 bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Call Trends</CardTitle>
            <p className="text-sm text-gray-600">Daily call volume over the past 30 days</p>
          </CardHeader>
          <CardContent>
            <div className="h-64 relative">
              {/* Chart Grid */}
              <div className="absolute inset-0 grid grid-cols-7 grid-rows-6 opacity-10">
                {Array.from({ length: 42 }).map((_, i) => (
                  <div key={i} className="border border-gray-300"></div>
                ))}
              </div>

              {/* Chart Line */}
              <svg className="absolute inset-0 w-full h-full">
                <polyline
                  points="0,200 50,180 100,160 150,140 200,120 250,100 300,90 350,80 400,70"
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="3"
                />
                <polyline
                  points="0,220 50,210 100,200 150,190 200,180 250,170 300,160 350,150 400,140"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                />
              </svg>

              {/* Legend */}
              <div className="absolute bottom-4 left-4 flex gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  <span className="text-gray-600">Total Calls</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                  <span className="text-gray-600">Successful</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="border-gray-200 bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Recent Calls</CardTitle>
            <p className="text-sm text-gray-600">Latest patient interactions</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentCalls.map((call) => (
                <div key={call.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-gray-900 truncate">{call.patient}</p>
                      <Badge className={getStatusColor(call.status)}>{call.status}</Badge>
                    </div>
                    <p className="text-xs text-gray-600">{call.type}</p>
                    <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      <span>{call.duration}</span>
                      <span>•</span>
                      <span>{call.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Button
              variant="outline"
              className="w-full mt-4 border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
            >
              View All Calls
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Appointment Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-gray-200 bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Today's Appointments</CardTitle>
            <p className="text-sm text-gray-600">Scheduled patient visits</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { time: "09:00 AM", patient: "Alice Brown", type: "Consultation", doctor: "Dr. Smith" },
                { time: "10:30 AM", patient: "John Doe", type: "Follow-up", doctor: "Dr. Johnson" },
                { time: "02:00 PM", patient: "Mary Wilson", type: "Check-up", doctor: "Dr. Davis" },
                { time: "03:30 PM", patient: "David Lee", type: "Consultation", doctor: "Dr. Smith" },
              ].map((appointment, index) => (
                <div key={index} className="flex items-center gap-3 p-3 rounded-lg border border-gray-100">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-gray-900">{appointment.patient}</p>
                      <span className="text-sm text-gray-500">{appointment.time}</span>
                    </div>
                    <p className="text-sm text-gray-600">
                      {appointment.type} with {appointment.doctor}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-200 bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Quick Actions</CardTitle>
            <p className="text-sm text-gray-600">Common tasks and shortcuts</p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <Button className="h-20 flex flex-col items-center justify-center bg-blue-600 hover:bg-blue-700 text-white">
                <PhoneCall className="w-6 h-6 mb-2" />
                <span className="text-sm">Start Call</span>
              </Button>
              <Button
                variant="outline"
                className="h-20 flex flex-col items-center justify-center border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
              >
                <Calendar className="w-6 h-6 mb-2" />
                <span className="text-sm">Schedule</span>
              </Button>
              <Button
                variant="outline"
                className="h-20 flex flex-col items-center justify-center border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
              >
                <Users className="w-6 h-6 mb-2" />
                <span className="text-sm">Patients</span>
              </Button>
              <Button
                variant="outline"
                className="h-20 flex flex-col items-center justify-center border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
              >
                <PlayCircle className="w-6 h-6 mb-2" />
                <span className="text-sm">Recordings</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
