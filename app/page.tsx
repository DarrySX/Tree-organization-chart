import { OrgChart } from "@/components/org-chart"
import organizationData from "@/data/organization-data.json"
import type { Employee } from "@/types/employee"

export default function Home() {
  return (
    <main className="h-screen w-full">
      <OrgChart initialData={organizationData as Employee} />
    </main>
  )
}
