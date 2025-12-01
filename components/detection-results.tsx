"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Image from "next/image"

interface DetectionResult {
  status: "success" | "error"
  input_image: string
  cars: Array<{
    car_image: string
    matricule_image: string
    matricule: string
  }>
}

interface DetectionResultsProps {
  results: DetectionResult
}

export function DetectionResults({ results }: DetectionResultsProps) {
  if (results.status === "error") {
    return (
      <Card className="border-destructive">
        <CardHeader>
          <CardTitle className="text-destructive">Detection Failed</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Unable to process the image. Please try another image.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Detection Results</CardTitle>
        <CardDescription>Found {results.cars.length} car(s) in the image</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="font-medium mb-3">Submitted Image</h3>
          <div className="relative w-full h-64 bg-muted rounded-lg overflow-hidden">
            <Image
              src={results.input_image || "/placeholder.svg"}
              alt="Submitted image"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {results.cars.length > 0 && (
          <div>
            <h3 className="font-medium mb-3">Detected Cars</h3>
            <div className="grid gap-4 md:grid-cols-2">
              {results.cars.map((car, idx) => (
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
        )}
      </CardContent>
    </Card>
  )
}
