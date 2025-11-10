"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Phone,
  Clock,
  DollarSign,
  Users,
  Calendar,
  Download,
  Filter,
  RefreshCw,
} from "lucide-react"

export default function AnalyticsPage() {
  const [dateRange, setDateRange] = useState("30d")
  const [selectedMetric, setSelectedMetric] = useState("calls")

  const metrics = {
    totalCalls: { value: 2847, change: 12.5, trend: "up" },
    avgDuration: { value: "4:23", change: -2.1, trend: "down" },
    successRate: { value: "94.2%", change: 3.8, trend: "up" },
    totalCost: { value: "$4,892", change: -5.2, trend: "down" },
    activeAgents: { value: 8, change: 0, trend: "neutral" },
    satisfaction: { value: "4.7/5", change: 0.3, trend: "up" },
  }

  const callsByHour = [
    { hour: "00", calls: 12 },
    { hour: "01", calls: 8 },
    { hour: "02", calls: 5 },
    { hour: "03", calls: 3 },
    { hour: "04", calls: 2 },
    { hour: "05", calls: 4 },
    { hour: "06", calls: 15 },
    { hour: "07", calls: 28 },
    { hour: "08", calls: 45 },
    { hour: "09", calls: 78 },
    { hour: "10", calls: 92 },
    { hour: "11", calls: 87 },
    { hour: "12", calls: 65 },
    { hour: "13", calls: 72 },
    { hour: "14", calls: 89 },
    { hour: "15", calls: 95 },
    { hour: "16", calls: 82 },
    { hour: "17", calls: 67 },
    { hour: "18", calls: 45 },
    { hour: "19", calls: 32 },
    { hour: "20", calls: 25 },
    { hour: "21", calls: 18 },
    { hour: "22", calls: 15 },
    { hour: "23", calls: 10 },
  ]

  const topAgents = [
    { name: "Reception Assistant", calls: 1247, success: 94.2, avgDuration: "3:45" },
    { name: "Prescription Refill Bot", calls: 892, success: 97.8, avgDuration: "2:12" },
    { name: "Test Results Assistant", calls: 456, success: 89.1, avgDuration: "4:56" },
    { name: "Insurance Verification", calls: 252, success: 91.5, avgDuration: "5:23" },
  ]

  const callOutcomes = [
    { outcome: "Appointment Scheduled", count: 1247, percentage: 43.8 },
    { outcome: "Information Provided", count: 892, percentage: 31.3 },
    { outcome: "Prescription Processed", count: 456, percentage: 16.0 },
    { outcome: "Transferred to Staff", count: 252, percentage: 8.9 },
  ]

  const getTrendIcon = (trend: string, change: number) => {
    if (trend === "up") return <TrendingUp className="w-4 h-4 text-green-600" />
    if (trend === "down") return <TrendingDown className="w-4 h-4 text-red-600" />
    return <div className="w-4 h-4" />
  }

  const getTrendColor = (trend: string) => {
    if (trend === "up") return "text-green-600"
    if (trend === "down") return "text-red-600"
    return "text-gray-600"
  }

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-gray-600">Comprehensive insights into your healthcare communications</p>
        </div>
        <div className="flex gap-2">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-32 border-gray-300 focus:border-blue-500 focus:ring-blue-500">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent">
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
          <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent">
            <RefreshCw className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <Card className="border-gray-200 bg-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Calls</p>
                <p className="text-2xl font-bold text-gray-900">{metrics.totalCalls.value.toLocaleString()}</p>
                <div className="flex items-center mt-1">
                  {getTrendIcon(metrics.totalCalls.trend, metrics.totalCalls.change)}
                  <span className={`text-sm ml-1 ${getTrendColor(metrics.totalCalls.trend)}`}>
                    {metrics.totalCalls.change > 0 ? "+" : ""}
                    {metrics.totalCalls.change}%
                  </span>
                </div>
              </div>
              <Phone className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-200 bg-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg Duration</p>
                <p className="text-2xl font-bold text-gray-900">{metrics.avgDuration.value}</p>
                <div className="flex items-center mt-1">
                  {getTrendIcon(metrics.avgDuration.trend, metrics.avgDuration.change)}
                  <span className={`text-sm ml-1 ${getTrendColor(metrics.avgDuration.trend)}`}>
                    {metrics.avgDuration.change > 0 ? "+" : ""}
                    {metrics.avgDuration.change}%
                  </span>
                </div>
              </div>
              <Clock className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-200 bg-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Success Rate</p>
                <p className="text-2xl font-bold text-gray-900">{metrics.successRate.value}</p>
                <div className="flex items-center mt-1">
                  {getTrendIcon(metrics.successRate.trend, metrics.successRate.change)}
                  <span className={`text-sm ml-1 ${getTrendColor(metrics.successRate.trend)}`}>
                    {metrics.successRate.change > 0 ? "+" : ""}
                    {metrics.successRate.change}%
                  </span>
                </div>
              </div>
              <BarChart3 className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-200 bg-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Cost</p>
                <p className="text-2xl font-bold text-gray-900">{metrics.totalCost.value}</p>
                <div className="flex items-center mt-1">
                  {getTrendIcon(metrics.totalCost.trend, metrics.totalCost.change)}
                  <span className={`text-sm ml-1 ${getTrendColor(metrics.totalCost.trend)}`}>
                    {metrics.totalCost.change > 0 ? "+" : ""}
                    {metrics.totalCost.change}%
                  </span>
                </div>
              </div>
              <DollarSign className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-200 bg-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Agents</p>
                <p className="text-2xl font-bold text-gray-900">{metrics.activeAgents.value}</p>
                <div className="flex items-center mt-1">
                  {getTrendIcon(metrics.activeAgents.trend, metrics.activeAgents.change)}
                  <span className={`text-sm ml-1 ${getTrendColor(metrics.activeAgents.trend)}`}>
                    {metrics.activeAgents.change === 0
                      ? "No change"
                      : `${metrics.activeAgents.change > 0 ? "+" : ""}${metrics.activeAgents.change}%`}
                  </span>
                </div>
              </div>
              <Users className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-200 bg-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Satisfaction</p>
                <p className="text-2xl font-bold text-gray-900">{metrics.satisfaction.value}</p>
                <div className="flex items-center mt-1">
                  {getTrendIcon(metrics.satisfaction.trend, metrics.satisfaction.change)}
                  <span className={`text-sm ml-1 ${getTrendColor(metrics.satisfaction.trend)}`}>
                    {metrics.satisfaction.change > 0 ? "+" : ""}
                    {metrics.satisfaction.change}
                  </span>
                </div>
              </div>
              <BarChart3 className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Call Volume by Hour */}
        <Card className="border-gray-200 bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Call Volume by Hour</CardTitle>
            <p className="text-sm text-gray-600">Daily call distribution over 24 hours</p>
          </CardHeader>
          <CardContent>
            <div className="h-64 relative">
              {/* Chart Grid */}
              <div className="absolute inset-0 grid grid-cols-12 grid-rows-6 opacity-10">
                {Array.from({ length: 72 }).map((_, i) => (
                  <div key={i} className="border border-gray-300"></div>
                ))}
              </div>

              {/* Bar Chart */}
              <div className="absolute inset-0 flex items-end justify-between px-2">
                {callsByHour.map((data, index) => (
                  <div key={data.hour} className="flex flex-col items-center">
                    <div
                      className="bg-blue-600 rounded-t w-3 transition-all duration-300 hover:bg-blue-700"
                      style={{ height: `${(data.calls / 100) * 200}px` }}
                    ></div>
                    {index % 4 === 0 && <span className="text-xs text-gray-500 mt-1">{data.hour}:00</span>}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Call Outcomes */}
        <Card className="border-gray-200 bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Call Outcomes</CardTitle>
            <p className="text-sm text-gray-600">Distribution of call results</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {callOutcomes.map((outcome, index) => (
                <div key={outcome.outcome} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-700">{outcome.outcome}</span>
                    <span className="text-gray-900 font-medium">
                      {outcome.count.toLocaleString()} ({outcome.percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${
                        index === 0
                          ? "bg-blue-600"
                          : index === 1
                            ? "bg-green-600"
                            : index === 2
                              ? "bg-orange-600"
                              : "bg-purple-600"
                      }`}
                      style={{ width: `${outcome.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Agent Performance and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Performing Agents */}
        <Card className="border-gray-200 bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Top Performing Agents</CardTitle>
            <p className="text-sm text-gray-600">Agent performance metrics</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topAgents.map((agent, index) => (
                <div
                  key={agent.name}
                  className="flex items-center justify-between p-3 rounded-lg border border-gray-100"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-blue-600">#{index + 1}</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{agent.name}</p>
                      <p className="text-xs text-gray-600">{agent.calls.toLocaleString()} calls</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-green-600">{agent.success}%</p>
                    <p className="text-xs text-gray-600">{agent.avgDuration} avg</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Trends */}
        <Card className="border-gray-200 bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Recent Trends</CardTitle>
            <p className="text-sm text-gray-600">Key insights and patterns</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-3 rounded-lg bg-green-50 border border-green-200">
                <TrendingUp className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-green-900">Call Success Rate Improved</p>
                  <p className="text-xs text-green-700">Success rate increased by 3.8% this month</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-lg bg-blue-50 border border-blue-200">
                <Calendar className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-blue-900">Peak Hours Identified</p>
                  <p className="text-xs text-blue-700">Highest call volume between 2-4 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-lg bg-orange-50 border border-orange-200">
                <Clock className="w-5 h-5 text-orange-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-orange-900">Average Duration Decreased</p>
                  <p className="text-xs text-orange-700">Calls are 2.1% shorter on average</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-lg bg-purple-50 border border-purple-200">
                <Users className="w-5 h-5 text-purple-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-purple-900">Patient Satisfaction High</p>
                  <p className="text-xs text-purple-700">4.7/5 average rating this month</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
