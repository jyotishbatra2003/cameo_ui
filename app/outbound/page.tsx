"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Construction, ArrowLeft, Phone, Users, BarChart3, Calendar } from "lucide-react"
import Link from "next/link"
import { HipaaFooter } from "@/components/hipaa-footer"

export default function OutboundPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Outbound Campaigns</h1>
            <p className="text-gray-600 mt-2">Automated outbound calling campaigns</p>
          </div>
          <Link href="/dashboard">
            <Button variant="outline" className="flex items-center gap-2 bg-transparent">
              <ArrowLeft className="w-4 h-4" />
              Go Back
            </Button>
          </Link>
        </div>

        {/* Coming Soon Card */}
        <Card className="max-w-2xl mx-auto mt-12">
          <CardHeader className="text-center pb-4">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Construction className="w-8 h-8 text-blue-600" />
            </div>
            <CardTitle className="text-2xl font-bold text-gray-900">Coming Soon</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-gray-600 text-lg">
              Our outbound campaign management system is currently under development.
            </p>
            <p className="text-gray-500">
              This feature will enable automated patient outreach, appointment reminders, and follow-up campaigns with
              full HIPAA compliance.
            </p>

            {/* Feature Preview */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
              <div className="bg-gray-50 p-4 rounded-lg">
                <Phone className="w-6 h-6 text-blue-600 mb-2" />
                <h3 className="font-semibold text-gray-900">Automated Calls</h3>
                <p className="text-sm text-gray-600">AI-powered outbound calling</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <Users className="w-6 h-6 text-green-600 mb-2" />
                <h3 className="font-semibold text-gray-900">Patient Outreach</h3>
                <p className="text-sm text-gray-600">Targeted campaign management</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <BarChart3 className="w-6 h-6 text-purple-600 mb-2" />
                <h3 className="font-semibold text-gray-900">Analytics</h3>
                <p className="text-sm text-gray-600">Campaign performance tracking</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <Calendar className="w-6 h-6 text-orange-600 mb-2" />
                <h3 className="font-semibold text-gray-900">Scheduling</h3>
                <p className="text-sm text-gray-600">Automated appointment booking</p>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
              <p className="text-blue-800 font-medium">Expected Launch: Q2 2025</p>
              <p className="text-blue-600 text-sm mt-1">
                We're working hard to bring you the most advanced outbound campaign tools for healthcare.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
      <HipaaFooter />
    </div>
  )
}
