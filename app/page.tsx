"use client"

import { useState, useEffect } from "react"
import { AppealsTable } from "@/components/appeals-table"
import { AppealsMap } from "@/components/appeals-map"
import { AppealsFilters } from "@/components/appeals-filters"
import { DetailModal } from "@/components/detail-modal"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MapPin, Table } from "lucide-react"

export default function Home() {
  const [appeals, setAppeals] = useState([])
  const [filteredAppeals, setFilteredAppeals] = useState([])
  const [selectedAppeal, setSelectedAppeal] = useState(null)
  const [statusFilter, setStatusFilter] = useState("Все")
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    // Load data from JSON file
    fetch("/data.json")
      .then((response) => response.json())
      .then((data) => {
        setAppeals(data)
        setFilteredAppeals(data)
      })
      .catch((error) => console.error("Error loading data:", error))
  }, [])

  useEffect(() => {
    // Apply filters
    let filtered = appeals

    if (statusFilter !== "Все") {
      filtered = filtered.filter((appeal) => appeal.status === statusFilter)
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (appeal) =>
          appeal.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          appeal.address.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    setFilteredAppeals(filtered)
  }, [statusFilter, searchQuery, appeals])

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-foreground text-balance">Система управления обращениями граждан</h1>
          <p className="mt-2 text-muted-foreground">Визуализация и отслеживание обращений граждан в реальном времени</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <AppealsFilters
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          totalAppeals={appeals.length}
          filteredCount={filteredAppeals.length}
        />

        <Card className="mt-6">
          <Tabs defaultValue="table" className="w-full">
            <div className="border-b border-border px-6 pt-6">
              <TabsList>
                <TabsTrigger value="table" className="flex items-center gap-2">
                  <Table className="h-4 w-4" />
                  Таблица
                </TabsTrigger>
                <TabsTrigger value="map" className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Карта
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="table" className="p-6 pt-4">
              <AppealsTable appeals={filteredAppeals} onSelectAppeal={setSelectedAppeal} />
            </TabsContent>

            <TabsContent value="map" className="p-0">
              <div className="h-[600px] w-full">
                <AppealsMap appeals={filteredAppeals} onSelectAppeal={setSelectedAppeal} />
              </div>
            </TabsContent>
          </Tabs>
        </Card>
      </main>

      {selectedAppeal && <DetailModal appeal={selectedAppeal} onClose={() => setSelectedAppeal(null)} />}
    </div>
  )
}
