"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { DownloadIcon } from "lucide-react"

// Mock data
const monthlyData = [
  { month: "Jan", savings: 2.4 },
  { month: "Feb", savings: 3.1 },
  { month: "Mar", savings: 4.5 },
  { month: "Apr", savings: 3.8 },
  { month: "May", savings: 5.2 },
  { month: "Jun", savings: 6.7 },
  { month: "Jul", savings: 7.3 },
  { month: "Aug", savings: 8.1 },
  { month: "Sep", savings: 7.5 },
  { month: "Oct", savings: 6.2 },
  { month: "Nov", savings: 5.8 },
  { month: "Dec", savings: 4.9 },
]

const quarterlyData = [
  { quarter: "Q1", savings: 10.0 },
  { quarter: "Q2", savings: 15.7 },
  { quarter: "Q3", savings: 22.9 },
  { quarter: "Q4", savings: 16.9 },
]

export function SavingsChart() {
  const [view, setView] = useState("monthly")

  const data = view === "monthly" ? monthlyData : quarterlyData
  const maxValue = Math.max(...data.map((d) => d.savings)) * 1.2

  const exportData = () => {
    // Implementation for exporting chart data
    console.log("Exporting chart data:", data)
  }

  return (
    <Card className="col-span-1">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Savings Over Time</CardTitle>
          <CardDescription>Total contract savings by period</CardDescription>
        </div>
        <div className="flex items-center gap-2">
          <Tabs defaultValue="monthly" value={view} onValueChange={setView}>
            <TabsList>
              <TabsTrigger value="monthly">Monthly</TabsTrigger>
              <TabsTrigger value="quarterly">Quarterly</TabsTrigger>
            </TabsList>
          </Tabs>
          <Button variant="outline" size="icon" onClick={exportData}>
            <DownloadIcon className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <svg width="100%" height="100%" viewBox="0 0 500 300">
            {/* Y-axis */}
            <line x1="40" y1="20" x2="40" y2="260" stroke="#e5e7eb" strokeWidth="1" />
            {/* X-axis */}
            <line x1="40" y1="260" x2="480" y2="260" stroke="#e5e7eb" strokeWidth="1" />

            {/* Y-axis labels */}
            <text x="35" y="260" textAnchor="end" fontSize="12" fill="#6b7280">
              0
            </text>
            <text x="35" y="180" textAnchor="end" fontSize="12" fill="#6b7280">
              {(maxValue / 3).toFixed(1)}M
            </text>
            <text x="35" y="100" textAnchor="end" fontSize="12" fill="#6b7280">
              {((maxValue * 2) / 3).toFixed(1)}M
            </text>
            <text x="35" y="20" textAnchor="end" fontSize="12" fill="#6b7280">
              {maxValue.toFixed(1)}M
            </text>

            {/* Horizontal grid lines */}
            <line x1="40" y1="180" x2="480" y2="180" stroke="#e5e7eb" strokeWidth="1" strokeDasharray="5,5" />
            <line x1="40" y1="100" x2="480" y2="100" stroke="#e5e7eb" strokeWidth="1" strokeDasharray="5,5" />
            <line x1="40" y1="20" x2="480" y2="20" stroke="#e5e7eb" strokeWidth="1" strokeDasharray="5,5" />

            {/* Bars */}
            {data.map((d, i) => {
              const barWidth = 25
              const gap =
                view === "monthly"
                  ? (480 - 40 - barWidth * data.length) / (data.length - 1)
                  : (480 - 40 - barWidth * data.length) / (data.length - 1)
              const x = 40 + (barWidth + gap) * i
              const barHeight = (d.savings / maxValue) * 240
              const y = 260 - barHeight

              return (
                <g key={i}>
                  <rect x={x} y={y} width={barWidth} height={barHeight} fill="#0ea5e9" rx="2" />
                  <text x={x + barWidth / 2} y={280} textAnchor="middle" fontSize="12" fill="#6b7280">
                    {view === "monthly" ? d.month : d.quarter}
                  </text>
                  <text x={x + barWidth / 2} y={y - 5} textAnchor="middle" fontSize="10" fill="#6b7280">
                    ${d.savings}M
                  </text>
                </g>
              )
            })}
          </svg>
        </div>
      </CardContent>
    </Card>
  )
}
