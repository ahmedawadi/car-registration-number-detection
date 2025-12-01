import { type NextRequest, NextResponse } from "next/server"

// Mock users database
const MOCK_USERS = [
  { email: "demo@example.com", password: "demo123" },
  { email: "test@example.com", password: "test123" },
]

// Mock detection data
const MOCK_DETECTIONS = [
  {
    status: "success",
    input_image: "/road-with-cars.png",
    cars: [
      {
        car_image: "/red-sedan.png",
        matricule_image: "/car-registration-plate.jpg",
        matricule: "AB-123-CD",
      },
      {
        car_image: "/black-suv-car.jpg",
        matricule_image: "/car-registration-plate.jpg",
        matricule: "XY-789-ZW",
      },
    ],
  },
  {
    status: "success",
    input_image: "/highway-with-vehicles.jpg",
    cars: [
      {
        car_image: "/white-truck-vehicle.jpg",
        matricule_image: "/car-registration-plate.jpg",
        matricule: "TR-456-UV",
      },
    ],
  },
]

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File
    const email = formData.get("email") as string
    const password = formData.get("password") as string

    // Validate credentials
    const userExists = MOCK_USERS.some((u) => u.email === email && u.password === password)

    if (!userExists) {
      return NextResponse.json({ message: "Unauthorized: Invalid credentials" }, { status: 401 })
    }

    if (!file) {
      return NextResponse.json({ message: "No file provided" }, { status: 400 })
    }

    // Convert file to base64 for mock response
    const buffer = await file.arrayBuffer()
    const base64 = Buffer.from(buffer).toString("base64")
    const inputImagePath = `data:image/jpeg;base64,${base64}`

    // Return mock detection result with random selection
    const mockResult = MOCK_DETECTIONS[Math.floor(Math.random() * MOCK_DETECTIONS.length)]

    return NextResponse.json({
      ...mockResult,
      input_image: inputImagePath,
    })
  } catch (error) {
    console.error("Detection error:", error)
    return NextResponse.json({ message: "Detection failed", status: "error" }, { status: 500 })
  }
}
