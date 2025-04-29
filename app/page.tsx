import { DashboardHeader } from "@/components/dashboard/header"
import { DashboardShell } from "@/components/dashboard/shell"
import { KpiCards } from "@/components/dashboard/kpi-cards"
import { SavingsChart } from "@/components/dashboard/savings-chart"
import { ContractTerminationsMap } from "@/components/dashboard/contract-terminations-map"
import { TopOpportunitiesTable } from "@/components/dashboard/top-opportunities-table"
import { SearchFilters } from "@/components/dashboard/search-filters"

export default function DashboardPage() {
  return (
    <DashboardShell>
      <DashboardHeader
        heading="DOGE Data Insights"
        text="Explore government contract savings and terminations data to drive targeted business development outreach."
      />
      <SearchFilters />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KpiCards />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <SavingsChart />
        <ContractTerminationsMap />
      </div>
      <TopOpportunitiesTable />
    </DashboardShell>
  )
}
