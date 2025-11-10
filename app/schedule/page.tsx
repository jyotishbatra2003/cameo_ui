"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Search,
  Plus,
  Calendar,
  Clock,
  User,
  Phone,
  MapPin,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  List,
} from "lucide-react"

export default function SchedulePage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [showCalendarView, setShowCalendarView] = useState(false)
  const [showNewAppointmentModal, setShowNewAppointmentModal] = useState(false)
  const [selectedDate, setSelectedDate] = useState(new Date())

  const appointments = [
    {
      id: "APT-001",
      patientName: "John Smith",
      patientPhone: "+1 (555) 123-4567",
      date: "2025-01-15",
      time: "09:00 AM",
      duration: "30 min",
      type: "Consultation",
      doctor: "Dr. Sarah Johnson",
      status: "confirmed",
      location: "Room 101",
      notes: "Follow-up for blood pressure medication",
    },
    {
      id: "APT-002",
      patientName: "Emily Davis",
      patientPhone: "+1 (555) 234-5678",
      date: "2025-01-15",
      time: "10:30 AM",
      duration: "45 min",
      type: "Physical Exam",
      doctor: "Dr. Michael Chen",
      status: "pending",
      location: "Room 203",
      notes: "Annual physical examination",
    },
    {
      id: "APT-003",
      patientName: "Robert Wilson",
      patientPhone: "+1 (555) 345-6789",
      date: "2025-01-15",
      time: "02:00 PM",
      duration: "20 min",
      type: "Lab Results",
      doctor: "Dr. Sarah Johnson",
      status: "confirmed",
      location: "Room 101",
      notes: "Discuss recent lab work results",
    },
    {
      id: "APT-004",
      patientName: "Lisa Anderson",
      patientPhone: "+1 (555) 456-7890",
      date: "2025-01-15",
      time: "03:30 PM",
      duration: "60 min",
      type: "Therapy Session",
      doctor: "Dr. Emma Rodriguez",
      status: "cancelled",
      location: "Room 305",
      notes: "Patient requested cancellation",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-700 border-green-200"
      case "pending":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      case "cancelled":
        return "bg-red-100 text-red-700 border-red-200"
      case "completed":
        return "bg-blue-100 text-blue-700 border-blue-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Consultation":
        return "bg-blue-100 text-blue-700 border-blue-200"
      case "Physical Exam":
        return "bg-purple-100 text-purple-700 border-purple-200"
      case "Lab Results":
        return "bg-green-100 text-green-700 border-green-200"
      case "Therapy Session":
        return "bg-orange-100 text-orange-700 border-orange-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const filteredAppointments = appointments.filter(
    (appointment) =>
      appointment.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.type.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const generateCalendarDays = () => {
    const year = selectedDate.getFullYear()
    const month = selectedDate.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const startDate = new Date(firstDay)
    startDate.setDate(startDate.getDate() - firstDay.getDay())

    const days = []
    for (let i = 0; i < 42; i++) {
      const date = new Date(startDate)
      date.setDate(startDate.getDate() + i)
      days.push(date)
    }
    return days
  }

  const getAppointmentsForDate = (date: Date) => {
    const dateStr = date.toISOString().split("T")[0]
    return appointments.filter((apt) => apt.date === dateStr)
  }

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Appointments</h1>
          <p className="text-gray-600">Manage patient appointments and scheduling</p>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={() => setShowCalendarView(!showCalendarView)}
            variant="outline"
            className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
          >
            {showCalendarView ? <List className="w-4 h-4 mr-2" /> : <CalendarDays className="w-4 h-4 mr-2" />}
            {showCalendarView ? "List View" : "Calendar View"}
          </Button>
          <Button onClick={() => setShowNewAppointmentModal(true)} className="bg-blue-600 hover:bg-blue-700 text-white">
            <Plus className="w-4 h-4 mr-2" />
            New Appointment
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <Card className="lg:col-span-2 border-gray-200 bg-white">
          <CardContent className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search appointments..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-200 bg-white">
          <CardContent className="p-4">
            <Select>
              <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                <SelectValue placeholder="Filter by Doctor" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Doctors</SelectItem>
                <SelectItem value="sarah">Dr. Sarah Johnson</SelectItem>
                <SelectItem value="michael">Dr. Michael Chen</SelectItem>
                <SelectItem value="emma">Dr. Emma Rodriguez</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        <Card className="border-gray-200 bg-white">
          <CardContent className="p-4">
            <Select>
              <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                <SelectValue placeholder="Filter by Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>
      </div>

      {/* Calendar View */}
      {showCalendarView && (
        <Card className="border-gray-200 bg-white">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold text-gray-900">
              {selectedDate.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
            </CardTitle>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => {
                  const newDate = new Date(selectedDate)
                  newDate.setMonth(newDate.getMonth() - 1)
                  setSelectedDate(newDate)
                }}
                className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => {
                  const newDate = new Date(selectedDate)
                  newDate.setMonth(newDate.getMonth() + 1)
                  setSelectedDate(newDate)
                }}
                className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-1 mb-4">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                <div key={day} className="p-2 text-center text-sm font-medium text-gray-500">
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {generateCalendarDays().map((date, index) => {
                const dayAppointments = getAppointmentsForDate(date)
                const isCurrentMonth = date.getMonth() === selectedDate.getMonth()
                const isToday = date.toDateString() === new Date().toDateString()

                return (
                  <div
                    key={index}
                    className={`min-h-[100px] p-2 border border-gray-100 ${
                      isCurrentMonth ? "bg-white" : "bg-gray-50"
                    } ${isToday ? "ring-2 ring-blue-500" : ""}`}
                  >
                    <div
                      className={`text-sm font-medium mb-1 ${
                        isCurrentMonth ? "text-gray-900" : "text-gray-400"
                      } ${isToday ? "text-blue-600" : ""}`}
                    >
                      {date.getDate()}
                    </div>
                    <div className="space-y-1">
                      {dayAppointments.slice(0, 2).map((apt) => (
                        <div
                          key={apt.id}
                          className="text-xs p-1 rounded bg-blue-100 text-blue-700 truncate"
                          title={`${apt.time} - ${apt.patientName}`}
                        >
                          {apt.time} {apt.patientName}
                        </div>
                      ))}
                      {dayAppointments.length > 2 && (
                        <div className="text-xs text-gray-500">+{dayAppointments.length - 2} more</div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* List View */}
      {!showCalendarView && (
        <div className="grid grid-cols-1 gap-4">
          {filteredAppointments.map((appointment) => (
            <Card key={appointment.id} className="border-gray-200 bg-white hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <User className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{appointment.patientName}</h3>
                        <Badge className={getStatusColor(appointment.status)}>{appointment.status}</Badge>
                        <Badge className={getTypeColor(appointment.type)}>{appointment.type}</Badge>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {appointment.date}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {appointment.time} ({appointment.duration})
                        </div>
                        <div className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          {appointment.doctor}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {appointment.location}
                        </div>
                      </div>
                      {appointment.notes && <p className="text-sm text-gray-600 mt-2 italic">"{appointment.notes}"</p>}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
                    >
                      <Phone className="w-4 h-4 mr-1" />
                      Call
                    </Button>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                      Edit
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* New Appointment Modal */}
      {showNewAppointmentModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="bg-white border-gray-200 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-xl font-bold text-gray-900">Schedule New Appointment</CardTitle>
                <p className="text-sm text-gray-600">Create a new patient appointment</p>
              </div>
              <Button
                variant="ghost"
                onClick={() => setShowNewAppointmentModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </Button>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="patient-name" className="text-sm text-gray-700">
                    Patient Name
                  </Label>
                  <Input
                    id="patient-name"
                    placeholder="Enter patient name"
                    className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <Label htmlFor="patient-phone" className="text-sm text-gray-700">
                    Phone Number
                  </Label>
                  <Input
                    id="patient-phone"
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="appointment-date" className="text-sm text-gray-700">
                    Date
                  </Label>
                  <Input
                    id="appointment-date"
                    type="date"
                    className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <Label htmlFor="appointment-time" className="text-sm text-gray-700">
                    Time
                  </Label>
                  <Input
                    id="appointment-time"
                    type="time"
                    className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="appointment-type" className="text-sm text-gray-700">
                    Appointment Type
                  </Label>
                  <Select>
                    <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="consultation">Consultation</SelectItem>
                      <SelectItem value="physical">Physical Exam</SelectItem>
                      <SelectItem value="lab">Lab Results</SelectItem>
                      <SelectItem value="therapy">Therapy Session</SelectItem>
                      <SelectItem value="followup">Follow-up</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="doctor-select" className="text-sm text-gray-700">
                    Doctor
                  </Label>
                  <Select>
                    <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                      <SelectValue placeholder="Select doctor" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sarah">Dr. Sarah Johnson</SelectItem>
                      <SelectItem value="michael">Dr. Michael Chen</SelectItem>
                      <SelectItem value="emma">Dr. Emma Rodriguez</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="appointment-notes" className="text-sm text-gray-700">
                  Notes
                </Label>
                <Textarea
                  id="appointment-notes"
                  rows={3}
                  className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  placeholder="Add any additional notes or special instructions..."
                />
              </div>

              <div className="flex gap-2 pt-4 border-t border-gray-200">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Schedule Appointment
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowNewAppointmentModal(false)}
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
