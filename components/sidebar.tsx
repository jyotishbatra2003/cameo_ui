"use client"

import { useState } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Phone,
  LayoutDashboard,
  PhoneCall,
  Calendar,
  Users,
  Settings,
  Headphones,
  BarChart3,
  UserCheck,
  PhoneOutgoing,
  Crown,
  Shield,
  User,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from "lucide-react"

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const [userRole] = useState("ClientAdmin") // This would come from auth context
  const pathname = usePathname()

  // Don't show sidebar on landing and auth pages
  if (pathname === "/" || pathname === "/auth") {
    return null
  }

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

  const menuItems = [
    { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard", roles: ["SuperAdmin", "ClientAdmin", "Staff"] },
    { href: "/calls", icon: PhoneCall, label: "Calls", roles: ["SuperAdmin", "ClientAdmin", "Staff"] },
    { href: "/schedule", icon: Calendar, label: "Appointments", roles: ["SuperAdmin", "ClientAdmin", "Staff"] },
    { href: "/agents", icon: Headphones, label: "AI Agents", roles: ["SuperAdmin", "ClientAdmin"] },
    { href: "/admin/users", icon: UserCheck, label: "User Management", roles: ["SuperAdmin", "ClientAdmin"] },
    { href: "/phone-numbers", icon: Phone, label: "Phone Numbers", roles: ["SuperAdmin", "ClientAdmin"] },
    { href: "/voice-library", icon: Users, label: "Voice Library", roles: ["SuperAdmin", "ClientAdmin"] },
    { href: "/outbound", icon: PhoneOutgoing, label: "Outbound Campaigns", roles: ["SuperAdmin", "ClientAdmin"] },
    { href: "/analytics", icon: BarChart3, label: "Analytics", roles: ["SuperAdmin", "ClientAdmin", "Staff"] },
    { href: "/settings", icon: Settings, label: "Settings", roles: ["SuperAdmin", "ClientAdmin", "Staff"] },
  ]

  const filteredMenuItems = menuItems.filter((item) => item.roles.includes(userRole))

  return (
    <div
      className={`${collapsed ? "w-16" : "w-64"} bg-white border-r border-gray-200 transition-all duration-300 flex flex-col`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Cameo</span>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCollapsed(!collapsed)}
            className="text-gray-500 hover:text-gray-700"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </Button>
        </div>
        {!collapsed && <div className="mt-3">{getRoleBadge(userRole)}</div>}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {filteredMenuItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link key={item.href} href={item.href}>
                <Button
                  variant={isActive ? "default" : "ghost"}
                  className={`w-full justify-start ${
                    isActive ? "bg-blue-600 text-white hover:bg-blue-700" : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {!collapsed && <span className="ml-3">{item.label}</span>}
                </Button>
              </Link>
            )
          })}
        </div>
      </nav>

      {/* User Info */}
      {!collapsed && (
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-gray-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">Dr. John Smith</p>
              <p className="text-xs text-gray-500 truncate">john@clinic.com</p>
            </div>
          </div>
          <Button variant="outline" className="w-full border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent">
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      )}

      {/* System Status */}
      {!collapsed && (
        <div className="p-4 bg-green-50 border-t border-gray-200">
          <div className="flex items-center gap-2 text-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-green-700 font-medium">System Online</span>
          </div>
          <div className="text-xs text-green-600 mt-1">
            <div>Uptime: 99.9%</div>
            <div>Active Calls: 23</div>
          </div>
        </div>
      )}
    </div>
  )
}
