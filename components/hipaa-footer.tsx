import { Shield, Lock, FileText } from "lucide-react"

export function HipaaFooter() {
  return (
    <div className="border-t border-gray-200 bg-gray-50 px-6 py-4 mt-auto">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-6 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-green-600" />
            <span>HIPAA Compliant</span>
          </div>
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-blue-600" />
            <span>End-to-End Encrypted</span>
          </div>
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-purple-600" />
            <span>Audit Trail Enabled</span>
          </div>
        </div>
        <div className="text-sm text-gray-500">© 2025 Cameo Dashboard. SOC 2 Type II Certified.</div>
      </div>
    </div>
  )
}
