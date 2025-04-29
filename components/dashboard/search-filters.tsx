"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { Badge } from "@/components/ui/badge"
import { BookmarkIcon, CalendarIcon, FilterIcon, SearchIcon, XIcon } from "lucide-react"
import { format } from "date-fns"

export function SearchFilters() {
  const [searchQuery, setSearchQuery] = useState("")
  const [agency, setAgency] = useState("")
  const [contractSize, setContractSize] = useState("")
  const [dateRange, setDateRange] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: undefined,
    to: undefined,
  })
  const [activeFilters, setActiveFilters] = useState<string[]>([])

  const addFilter = (filter: string) => {
    if (!activeFilters.includes(filter)) {
      setActiveFilters([...activeFilters, filter])
    }
  }

  const removeFilter = (filter: string) => {
    setActiveFilters(activeFilters.filter((f) => f !== filter))
  }

  const handleSearch = () => {
    if (searchQuery) addFilter(`Search: ${searchQuery}`)
    if (agency) addFilter(`Agency: ${agency}`)
    if (contractSize) addFilter(`Size: ${contractSize}`)
    if (dateRange.from && dateRange.to) {
      addFilter(`Date: ${format(dateRange.from, "MMM d, yyyy")} - ${format(dateRange.to, "MMM d, yyyy")}`)
    }
  }

  const saveQuery = () => {
    // Implementation for saving the current query
    console.log("Saving query:", { searchQuery, agency, contractSize, dateRange })
  }

  return (
    <div className="space-y-4 bg-card rounded-lg p-4 shadow-sm">
      <div className="flex flex-col gap-4 md:flex-row">
        <div className="relative flex-1">
          <SearchIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search by agency, vendor, location, or keywords..."
            className="w-full pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <Select value={agency} onValueChange={setAgency}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="Agency" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="hhs">Health & Human Services</SelectItem>
            <SelectItem value="dod">Department of Defense</SelectItem>
            <SelectItem value="va">Veterans Affairs</SelectItem>
            <SelectItem value="cms">CMS</SelectItem>
            <SelectItem value="nih">NIH</SelectItem>
          </SelectContent>
        </Select>

        <Select value={contractSize} onValueChange={setContractSize}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="Contract Size" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="lt100k">Less than $100K</SelectItem>
            <SelectItem value="100k-1m">$100K - $1M</SelectItem>
            <SelectItem value="1m-10m">$1M - $10M</SelectItem>
            <SelectItem value="gt10m">Greater than $10M</SelectItem>
          </SelectContent>
        </Select>

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className="w-full md:w-[240px] justify-start text-left font-normal">
              <CalendarIcon className="mr-2 h-4 w-4" />
              {dateRange.from ? (
                dateRange.to ? (
                  <>
                    {format(dateRange.from, "MMM d, yyyy")} - {format(dateRange.to, "MMM d, yyyy")}
                  </>
                ) : (
                  format(dateRange.from, "MMM d, yyyy")
                )
              ) : (
                <span>Date Range</span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="range"
              selected={dateRange}
              onSelect={(range) => setDateRange(range as { from: Date; to: Date })}
              initialFocus
            />
          </PopoverContent>
        </Popover>

        <Button onClick={handleSearch}>
          <FilterIcon className="mr-2 h-4 w-4" />
          Apply Filters
        </Button>

        <Button variant="outline" onClick={saveQuery}>
          <BookmarkIcon className="mr-2 h-4 w-4" />
          Save Query
        </Button>
      </div>

      {activeFilters.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {activeFilters.map((filter) => (
            <Badge key={filter} variant="secondary" className="flex items-center gap-1">
              {filter}
              <XIcon className="h-3 w-3 cursor-pointer" onClick={() => removeFilter(filter)} />
            </Badge>
          ))}
        </div>
      )}
    </div>
  )
}
