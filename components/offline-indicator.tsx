"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { WifiOff, Wifi } from "lucide-react"

export function OfflineIndicator() {
  const [isOnline, setIsOnline] = useState(true)
  const [showIndicator, setShowIndicator] = useState(false)

  useEffect(() => {
    const updateOnlineStatus = () => {
      const online = navigator.onLine
      setIsOnline(online)

      if (!online) {
        setShowIndicator(true)
      } else if (showIndicator) {
        // Show "back online" message briefly
        setTimeout(() => setShowIndicator(false), 3000)
      }
    }

    updateOnlineStatus()
    window.addEventListener("online", updateOnlineStatus)
    window.addEventListener("offline", updateOnlineStatus)

    return () => {
      window.removeEventListener("online", updateOnlineStatus)
      window.removeEventListener("offline", updateOnlineStatus)
    }
  }, [showIndicator])

  if (!showIndicator) return null

  return (
    <div className="fixed top-20 left-4 right-4 z-50 md:left-auto md:right-4 md:max-w-sm">
      <Card
        className={`bg-card/95 backdrop-blur-sm border-border shadow-lg ${
          isOnline ? "border-green-500/50" : "border-yellow-500/50"
        }`}
      >
        <CardContent className="p-3">
          <div className="flex items-center gap-2">
            {isOnline ? <Wifi className="h-4 w-4 text-green-500" /> : <WifiOff className="h-4 w-4 text-yellow-500" />}
            <span className="text-sm">
              {isOnline ? "Back online!" : "You're offline. Some features may be limited."}
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
