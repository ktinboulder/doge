"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { ChevronDownIcon, ChevronUpIcon, DownloadIcon, FilterIcon } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// Mock data
const opportunities = [
  {
    id: "CONT-12345",
    agency: "Health & Human Services",
    vendor: "MedTech Solutions",
    location: "Washington, DC",
    type: "Savings",
    amount: 4500000,
    date: "2023-11-15",
  },
  {
    id: "CONT-23456",
    agency: "Veterans Affairs",
    vendor: "Healthcare Systems Inc.",
    location: "Atlanta, GA",
    type: "Termination",
    amount: 2800000,
    date: "2023-10-28",
  },
  {
    id: "CONT-34567",
    agency: "Department of Defense",
    vendor: "SecureTech Partners",
    location: "San Diego, CA",
    type: "Savings",
    amount: 6200000,
    date: "2023-12-05",
  },
  {
    id: "CONT-45678",
    agency: "CMS",
    vendor: "Data Analytics Group",
    location: "Chicago, IL",
    type: "Termination",
    amount: 1900000,
    date: "2023-11-20",
  },
  {
    id: "CONT-56789",
    agency: "NIH",
    vendor: "Research Innovations LLC",
    location: "Boston, MA",
    type: "Savings",
    amount: 3700000,
    date: "2023-12-12",
  },
]

export function TopOpportunitiesTable() {
  const [sortField, setSortField] = useState("amount")
  const [sortDirection, setSortDirection] = useState("desc")
  const [typeFilter, setTypeFilter] = useState("all")

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("desc")
    }
  }

  const filteredData =
    typeFilter === "all" ? opportunities : opportunities.filter((item) => item.type.toLowerCase() === typeFilter)

  const sortedData = [...filteredData].sort((a, b) => {
    if (sortField === "amount") {
      return sortDirection === "asc" ? a.amount - b.amount : b.amount - a.amount
    } else if (sortField === "date") {
      return sortDirection === "asc"
        ? new Date(a.date).getTime() - new Date(b.date).getTime()
        : new Date(b.date).getTime() - new Date(a.date).getTime()
    } else {
      // For string fields
      const aValue = a[sortField as keyof typeof a] as string
      const bValue = b[sortField as keyof typeof b] as string
      return sortDirection === "asc" ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue)
    }
  })

  const exportData = () => {
    // Implementation for exporting table data
    console.log("Exporting table data:", sortedData)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(date)
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <Card className="col-span-1 md:col-span-2">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Top Opportunities</CardTitle>
          <CardDescription>Recent contract savings and terminations</CardDescription>
        </div>
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <FilterIcon className="mr-2 h-4 w-4" />
                {typeFilter === "all" ? "All Types" : typeFilter === "savings" ? "Savings Only" : "Terminations Only"}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setTypeFilter("all")}>All Types</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTypeFilter("savings")}>Savings Only</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTypeFilter("termination")}>Terminations Only</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="outline" size="icon" onClick={exportData}>
            <DownloadIcon className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="cursor-pointer" onClick={() => handleSort("id")}>
                Contract ID
                {sortField === "id" &&
                  (sortDirection === "asc" ? (
                    <ChevronUpIcon className="ml-1 inline h-4 w-4" />
                  ) : (
                    <ChevronDownIcon className="ml-1 inline h-4 w-4" />
                  ))}
              </TableHead>
              <TableHead className="cursor-pointer" onClick={() => handleSort("agency")}>
                Agency
                {sortField === "agency" &&
                  (sortDirection === "asc" ? (
                    <ChevronUpIcon className="ml-1 inline h-4 w-4" />
                  ) : (
                    <ChevronDownIcon className="ml-1 inline h-4 w-4" />
                  ))}
              </TableHead>
              <TableHead className="cursor-pointer" onClick={() => handleSort("vendor")}>
                Vendor
                {sortField === "vendor" &&
                  (sortDirection === "asc" ? (
                    <ChevronUpIcon className="ml-1 inline h-4 w-4" />
                  ) : (
                    <ChevronDownIcon className="ml-1 inline h-4 w-4" />
                  ))}
              </TableHead>
              <TableHead className="cursor-pointer" onClick={() => handleSort("location")}>
                Location
                {sortField === "location" &&
                  (sortDirection === "asc" ? (
                    <ChevronUpIcon className="ml-1 inline h-4 w-4" />
                  ) : (
                    <ChevronDownIcon className="ml-1 inline h-4 w-4" />
                  ))}
              </TableHead>
              <TableHead className="cursor-pointer" onClick={() => handleSort("type")}>
                Type
                {sortField === "type" &&
                  (sortDirection === "asc" ? (
                    <ChevronUpIcon className="ml-1 inline h-4 w-4" />
                  ) : (
                    <ChevronDownIcon className="ml-1 inline h-4 w-4" />
                  ))}
              </TableHead>
              <TableHead className="cursor-pointer text-right" onClick={() => handleSort("amount")}>
                Amount
                {sortField === "amount" &&
                  (sortDirection === "asc" ? (
                    <ChevronUpIcon className="ml-1 inline h-4 w-4" />
                  ) : (
                    <ChevronDownIcon className="ml-1 inline h-4 w-4" />
                  ))}
              </TableHead>
              <TableHead className="cursor-pointer" onClick={() => handleSort("date")}>
                Date
                {sortField === "date" &&
                  (sortDirection === "asc" ? (
                    <ChevronUpIcon className="ml-1 inline h-4 w-4" />
                  ) : (
                    <ChevronDownIcon className="ml-1 inline h-4 w-4" />
                  ))}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedData.map((item) => (
              <TableRow key={item.id} className="cursor-pointer hover:bg-muted/50">
                <TableCell className="font-medium">{item.id}</TableCell>
                <TableCell>{item.agency}</TableCell>
                <TableCell>{item.vendor}</TableCell>
                <TableCell>{item.location}</TableCell>
                <TableCell>
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      item.type === "Savings" ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {item.type}
                  </span>
                </TableCell>
                <TableCell className="text-right">{formatCurrency(item.amount)}</TableCell>
                <TableCell>{formatDate(item.date)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
