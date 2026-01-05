"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { MapPin, Calendar, Hash } from "lucide-react"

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

export function DetailModal({ appeal, onClose }) {
  if (!appeal) return null

  return (
    <Dialog open={!!appeal} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div>
              <DialogTitle className="text-2xl">{appeal.category}</DialogTitle>
              <DialogDescription className="mt-2">Подробная информация об обращении</DialogDescription>
            </div>
            <Badge className={getStatusColor(appeal.status)}>{appeal.status}</Badge>
          </div>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          <div className="grid gap-4">
            <div className="flex items-start gap-3">
              <Hash className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Номер обращения</p>
                <p className="text-lg font-mono">{appeal.id}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Адрес</p>
                <p className="text-lg">{appeal.address}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Координаты: {appeal.latitude.toFixed(4)}, {appeal.longitude.toFixed(4)}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Дата регистрации</p>
                <p className="text-lg">
                  {new Date(appeal.created_at).toLocaleDateString("ru-RU", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-6">
            <h3 className="font-semibold text-lg mb-2">Описание проблемы</h3>
            <p className="text-muted-foreground leading-relaxed">{appeal.description}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
