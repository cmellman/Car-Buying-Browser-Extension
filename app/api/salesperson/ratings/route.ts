import { type NextRequest, NextResponse } from "next/server"

// Mock salesperson ratings
const salespersonRatings: Record<string, any> = {
  "john-smith-sunset-auto": {
    name: "John Smith",
    dealership: "Sunset Auto Sales",
    overallRating: 2.8,
    totalReviews: 34,
    honesty: 2.5,
    knowledge: 3.2,
    pressure: 2.1,
    communication: 3.0,
    redFlags: ["High pressure tactics reported", "Inconsistent information about vehicle history"],
  },
  "sarah-johnson-premium": {
    name: "Sarah Johnson",
    dealership: "Premium Motors",
    overallRating: 4.7,
    totalReviews: 56,
    honesty: 4.8,
    knowledge: 4.6,
    pressure: 4.5,
    communication: 4.9,
    redFlags: [],
  },
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const name = searchParams.get("name")
    const dealership = searchParams.get("dealership")

    const key = `${name}-${dealership}`.toLowerCase().replace(/\s+/g, "-")

    const salespersonData = salespersonRatings[key] || {
      name: name || "Unknown",
      dealership: dealership || "Unknown",
      overallRating: 3.5,
      totalReviews: 0,
      honesty: 3.5,
      knowledge: 3.5,
      pressure: 3.5,
      communication: 3.5,
      redFlags: ["No community data available yet"],
    }

    return NextResponse.json({
      success: true,
      data: salespersonData,
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch salesperson ratings" }, { status: 500 })
  }
}
