"use client"

import { Input } from "@/components/ui/input"
import { Search, Filter } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function AppealsFilters({
  statusFilter,
  setStatusFilter,
  searchQuery,
  setSearchQuery,
  totalAppeals,
  filteredCount,
}) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Поиск по категории или адресу..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Статус" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Все">Все статусы</SelectItem>
              <SelectItem value="В работе">В работе</SelectItem>
              <SelectItem value="Решено">Решено</SelectItem>
              <SelectItem value="Отклонено">Отклонено</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="text-sm text-muted-foreground">
        Найдено: <span className="font-medium text-foreground">{filteredCount}</span> из{" "}
        <span className="font-medium text-foreground">{totalAppeals}</span>
      </div>
    </div>
  )
}
