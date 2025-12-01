"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { authService } from "@/lib/auth"
import { Navigation } from "@/components/navigation"
import Image from "next/image"

interface HistoryItem {
  input_image: string
  cars: Array<{
    car_image: string
    matricule_image: string
    matricule: string
  }>
  timestamp: string
}

export default function HistoryPage() {
  const router = useRouter()
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [user, setUser] = useState(authService.getUser())
  const [selectedItem, setSelectedItem] = useState<HistoryItem | null>(null)

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      router.push("/login")
      return
    }

    const stored = localStorage.getItem("detection_history")
    if (stored) {
      setHistory(JSON.parse(stored))
    }
  }, [router])

  const handleLogout = () => {
    authService.logout()
    router.push("/login")
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation userName={user?.name} onLogout={handleLogout} isAuthenticated={true} />

      <main className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold">Detection History</h1>
          <p className="text-muted-foreground mt-2">View all your previous detections</p>
        </div>

        {history.length === 0 ? (
          <Card>
            <CardContent className="pt-8 text-center">
              <p className="text-muted-foreground mb-4">No detections yet. Upload an image to get started.</p>
              <Button onClick={() => router.push("/dashboard")}>Go to Dashboard</Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 lg:grid-cols-4">
            <div className="lg:col-span-1 space-y-2 max-h-[600px] overflow-y-auto">
              {history.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedItem(item)}
                  className={`w-full text-left p-3 rounded-lg border ${
                    selectedItem === item ? "border-primary bg-primary/10" : "border-border hover:border-primary"
                  }`}
                >
                  <p className="text-sm font-medium">{new Date(item.timestamp).toLocaleDateString()}</p>
                  <p className="text-xs text-muted-foreground">{item.cars.length} cars detected</p>
                </button>
              ))}
            </div>

            <div className="lg:col-span-3">
              {selectedItem ? (
                <Card>
                  <CardHeader>
                    <CardTitle>Detection Details</CardTitle>
                    <CardDescription>{new Date(selectedItem.timestamp).toLocaleString()}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h3 className="font-medium mb-3">Submitted Image</h3>
                      <div className="relative w-full h-64 bg-muted rounded-lg overflow-hidden">
                        <Image
                          src={selectedItem.input_image || "/placeholder.svg"}
                          alt="Submitted image"
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>

                    <div>
                      <h3 className="font-medium mb-3">Detected Cars ({selectedItem.cars.length})</h3>
                      <div className="grid gap-4 md:grid-cols-2">
                        {selectedItem.cars.map((car, idx) => (
                          <Card key={idx} className="bg-muted">
                            <CardContent className="pt-4 space-y-3">
                              <div>
                                <p className="text-xs text-muted-foreground mb-2">Car Image</p>
                                <div className="relative w-full h-32 bg-background rounded overflow-hidden">
                                  <Image
                                    src={car.car_image || "/placeholder.svg"}
                                    alt={`Car ${idx + 1}`}
                                    fill
                                    className="object-cover"
                                  />
                                </div>
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground">Registration Number</p>
                                <p className="text-lg font-mono font-bold text-primary">{car.matricule}</p>
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground mb-2">Number Plate</p>
                                <div className="relative w-full h-16 bg-background rounded overflow-hidden">
                                  <Image
                                    src={car.matricule_image || "/placeholder.svg"}
                                    alt={`Plate ${idx + 1}`}
                                    fill
                                    className="object-cover"
                                  />
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardContent className="pt-8 text-center">
                    <p className="text-muted-foreground">Select a detection from the list to view details</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
