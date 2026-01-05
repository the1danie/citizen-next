"use client"

import { useEffect, useRef, useState } from "react"

export function AppealsMap({ appeals, onSelectAppeal }) {
  const mapRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const markersRef = useRef([])
  const [mapReady, setMapReady] = useState(false)

  useEffect(() => {
    if (typeof window === "undefined") return

    // Initialize map
    const initMap = async () => {
      const L = (await import("leaflet")).default

      if (!mapInstanceRef.current && mapRef.current) {
        // Center of Kazakhstan (Magnitogorsk coordinates from data)
        mapInstanceRef.current = L.map(mapRef.current).setView([53.2205, 63.6283], 13)

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        }).addTo(mapInstanceRef.current)

        // Wait for map to be ready
        mapInstanceRef.current.whenReady(() => {
          setMapReady(true)
        })
      }
    }

    initMap()

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
        setMapReady(false)
      }
    }
  }, [])

  useEffect(() => {
    if (!mapInstanceRef.current || !mapReady || typeof window === "undefined" || !appeals || appeals.length === 0) return

    const updateMarkers = async () => {
      const L = (await import("leaflet")).default

      // Clear existing markers
      markersRef.current.forEach((marker) => {
        if (marker && mapInstanceRef.current) {
          marker.remove()
        }
      })
      markersRef.current = []

      // Define custom icons for different statuses
      const getMarkerColor = (status) => {
        switch (status) {
          case "В работе":
            return "#3b82f6" // blue
          case "Решено":
            return "#10b981" // green
          case "Отклонено":
            return "#ef4444" // red
          default:
            return "#6b7280" // gray
        }
      }

      // Filter appeals with valid coordinates
      const validAppeals = appeals.filter(
        (appeal) =>
          appeal &&
          typeof appeal.latitude === "number" &&
          typeof appeal.longitude === "number" &&
          !isNaN(appeal.latitude) &&
          !isNaN(appeal.longitude)
      )

      // Add new markers
      validAppeals.forEach((appeal) => {
        const color = getMarkerColor(appeal.status)

        const customIcon = L.divIcon({
          html: `<div style="background-color: ${color}; width: 24px; height: 24px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
          className: "custom-marker",
          iconSize: [24, 24],
          iconAnchor: [12, 12],
        })

        const marker = L.marker([appeal.latitude, appeal.longitude], {
          icon: customIcon,
        }).addTo(mapInstanceRef.current)

        marker.bindPopup(`
          <div style="min-width: 200px;">
            <h3 style="font-weight: bold; margin-bottom: 8px;">${appeal.category}</h3>
            <p style="margin-bottom: 4px;"><strong>ID:</strong> ${appeal.id}</p>
            <p style="margin-bottom: 4px;"><strong>Адрес:</strong> ${appeal.address}</p>
            <p style="margin-bottom: 4px;"><strong>Статус:</strong> ${appeal.status}</p>
            <button
              onclick="window.dispatchEvent(new CustomEvent('selectAppeal', { detail: ${appeal.id} }))"
              style="margin-top: 8px; padding: 4px 12px; background-color: ${color}; color: white; border: none; border-radius: 4px; cursor: pointer;"
            >
              Подробнее
            </button>
          </div>
        `)

        markersRef.current.push(marker)
      })

      // Adjust map bounds to fit all markers
      if (validAppeals.length > 0) {
        const bounds = L.latLngBounds(validAppeals.map((appeal) => [appeal.latitude, appeal.longitude]))
        mapInstanceRef.current.fitBounds(bounds, { padding: [50, 50] })
      }
    }

    updateMarkers()
  }, [appeals, mapReady])

  useEffect(() => {
    const handleSelectAppeal = (event) => {
      const appealId = event.detail
      const appeal = appeals.find((a) => a.id === appealId)
      if (appeal) {
        onSelectAppeal(appeal)
      }
    }

    window.addEventListener("selectAppeal", handleSelectAppeal)
    return () => window.removeEventListener("selectAppeal", handleSelectAppeal)
  }, [appeals, onSelectAppeal])

  return <div ref={mapRef} className="h-full w-full rounded-lg" />
}
