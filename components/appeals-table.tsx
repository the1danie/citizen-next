"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, ChevronRight } from "lucide-react"

const ITEMS_PER_PAGE = 10

function getStatusVariant(status) {
  switch (status) {
    case "В работе":
      return "default"
    case "Решено":
      return "secondary"
    case "Отклонено":
      return "outline"
    default:
      return "default"
  }
}

function getStatusColor(status) {
  switch (status) {
    case "В работе":
      return "bg-accent text-accent-foreground"
    case "Решено":
      return "bg-primary/10 text-primary"
    case "Отклонено":
      return "bg-muted text-muted-foreground"
    default:
      return ""
  }
}

export function AppealsTable({ appeals, onSelectAppeal }) {
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.ceil(appeals.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const endIndex = startIndex + ITEMS_PER_PAGE
  const currentAppeals = appeals.slice(startIndex, endIndex)

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1)
    }
  }

  return (
    <div>
      <div className="rounded-lg border border-border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">ID</TableHead>
              <TableHead>Категория</TableHead>
              <TableHead>Адрес</TableHead>
              <TableHead>Статус</TableHead>
              <TableHead>Дата регистрации</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {currentAppeals.map((appeal) => (
              <TableRow
                key={appeal.id}
                className="cursor-pointer hover:bg-muted/50"
                onClick={() => onSelectAppeal(appeal)}
              >
                <TableCell className="font-mono text-sm">{appeal.id}</TableCell>
                <TableCell className="font-medium">{appeal.category}</TableCell>
                <TableCell>{appeal.address}</TableCell>
                <TableCell>
                  <Badge className={getStatusColor(appeal.status)}>{appeal.status}</Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {new Date(appeal.created_at).toLocaleDateString("ru-RU")}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Показаны {startIndex + 1}-{Math.min(endIndex, appeals.length)} из {appeals.length} обращений
        </p>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handlePrevPage} disabled={currentPage === 1}>
            <ChevronLeft className="h-4 w-4" />
            Назад
          </Button>
          <span className="text-sm">
            Страница {currentPage} из {totalPages}
          </span>
          <Button variant="outline" size="sm" onClick={handleNextPage} disabled={currentPage === totalPages}>
            Вперед
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
