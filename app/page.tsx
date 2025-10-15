import { OrgChart } from "@/components/org-chart"
import organizationData from "@/data/organization-data.json"
import type { Employee } from "@/types/employee"
import { Building2, Users, GitBranch } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white/70 backdrop-blur-lg border-b border-slate-200/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg">
                <Building2 className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
                  Organigrama Interactivo
                </h1>
                <p className="text-sm text-slate-600">Gestión Moderna de Organizaciones</p>
              </div>
            </div>
            <div className="flex items-center space-x-6 text-sm text-slate-600">
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4" />
                <span>50+ Empleados</span>
              </div>
              <div className="flex items-center space-x-2">
                <GitBranch className="h-4 w-4" />
                <span>Jerarquía Multi-nivel</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]" />
        <div className="relative h-[calc(100vh-80px)]">
          <OrgChart initialData={organizationData as Employee} />
        </div>
      </main>
    </div>
  )
}
