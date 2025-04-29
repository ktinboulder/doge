"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { DownloadIcon } from "lucide-react"

// Mock data for the US map visualization
const regionData = [
  { id: "west", name: "West", count: 78, value: 12.4 },
  { id: "midwest", name: "Midwest", count: 45, value: 8.7 },
  { id: "northeast", name: "Northeast", count: 92, value: 15.3 },
  { id: "south", name: "South", count: 63, value: 10.1 },
]

const agencyData = [
  { id: "hhs", name: "HHS", count: 105, value: 18.2 },
  { id: "dod", name: "DoD", count: 87, value: 14.5 },
  { id: "va", name: "VA", count: 62, value: 9.8 },
  { id: "cms", name: "CMS", count: 24, value: 4.0 },
]

export function ContractTerminationsMap() {
  const [view, setView] = useState("region")

  const data = view === "region" ? regionData : agencyData

  const exportData = () => {
    // Implementation for exporting map data
    console.log("Exporting map data:", data)
  }

  return (
    <Card className="col-span-1">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Contract Terminations</CardTitle>
          <CardDescription>Distribution by {view === "region" ? "region" : "agency"}</CardDescription>
        </div>
        <div className="flex items-center gap-2">
          <Tabs defaultValue="region" value={view} onValueChange={setView}>
            <TabsList>
              <TabsTrigger value="region">Region</TabsTrigger>
              <TabsTrigger value="agency">Agency</TabsTrigger>
            </TabsList>
          </Tabs>
          <Button variant="outline" size="icon" onClick={exportData}>
            <DownloadIcon className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {view === "region" ? (
          <div className="relative h-[300px] w-full">
            {/* Simplified US map visualization */}
            <svg width="100%" height="100%" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid meet">
              {/* West */}
              <path
                d="M100,100 L200,100 L200,300 L100,300 Z"
                fill="#0ea5e9"
                fillOpacity="0.7"
                stroke="#0369a1"
                strokeWidth="1"
              />
              <text x="150" y="200" textAnchor="middle" fill="white" fontWeight="bold">
                West
              </text>
              <text x="150" y="220" textAnchor="middle" fill="white">
                78 contracts
              </text>
              <text x="150" y="240" textAnchor="middle" fill="white">
                $12.4M
              </text>

              {/* Midwest */}
              <path
                d="M220,100 L320,100 L320,300 L220,300 Z"
                fill="#0ea5e9"
                fillOpacity="0.5"
                stroke="#0369a1"
                strokeWidth="1"
              />
              <text x="270" y="200" textAnchor="middle" fill="white" fontWeight="bold">
                Midwest
              </text>
              <text x="270" y="220" textAnchor="middle" fill="white">
                45 contracts
              </text>
              <text x="270" y="240" textAnchor="middle" fill="white">
                $8.7M
              </text>

              {/* Northeast */}
              <path
                d="M340,100 L440,100 L440,300 L340,300 Z"
                fill="#0ea5e9"
                fillOpacity="0.9"
                stroke="#0369a1"
                strokeWidth="1"
              />
              <text x="390" y="200" textAnchor="middle" fill="white" fontWeight="bold">
                Northeast
              </text>
              <text x="390" y="220" textAnchor="middle" fill="white">
                92 contracts
              </text>
              <text x="390" y="240" textAnchor="middle" fill="white">
                $15.3M
              </text>

              {/* South */}
              <path
                d="M460,100 L560,100 L560,300 L460,300 Z"
                fill="#0ea5e9"
                fillOpacity="0.6"
                stroke="#0369a1"
                strokeWidth="1"
              />
              <text x="510" y="200" textAnchor="middle" fill="white" fontWeight="bold">
                South
              </text>
              <text x="510" y="220" textAnchor="middle" fill="white">
                63 contracts
              </text>
              <text x="510" y="240" textAnchor="middle" fill="white">
                $10.1M
              </text>
            </svg>
          </div>
        ) : (
          <div className="h-[300px]">
            {/* Agency breakdown visualization */}
            <div className="flex h-full flex-col justify-center space-y-6">
              {agencyData.map((agency) => (
                <div key={agency.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{agency.name}</span>
                    <span className="text-sm text-muted-foreground">
                      {agency.count} contracts (${agency.value}M)
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-secondary">
                    <div
                      className="h-2.5 rounded-full bg-primary"
                      style={{ width: `${(agency.count / 105) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
