import { type NextRequest, NextResponse } from "next/server"

// Mock dealer ratings database
const dealerRatings: Record<string, any> = {
  "sunset-auto-sales": {
    name: "Sunset Auto Sales",
    overallRating: 3.2,
    totalReviews: 147,
    transparency: 2.8,
    pressure: 4.1,
    honesty: 3.0,
    experience: 3.5,
    redFlags: ["Multiple reports of hidden fees", "Pressure tactics reported by 23% of reviewers"],
    recentReviews: [
      {
        rating: 2,
        comment: "Added $2000 in fees at signing that weren't disclosed",
        date: "2024-01-15",
        helpful: 34,
      },
      {
        rating: 4,
        comment: "Good selection, but be firm on price",
        date: "2024-01-10",
        helpful: 12,
      },
    ],
  },
  "premium-motors": {
    name: "Premium Motors",
    overallRating: 4.6,
    totalReviews: 89,
    transparency: 4.8,
    pressure: 4.2,
    honesty: 4.7,
    experience: 4.5,
    redFlags: [],
    recentReviews: [
      {
        rating: 5,
        comment: "Transparent pricing, no hidden fees. Great experience!",
        date: "2024-01-20",
        helpful: 45,
      },
      {
        rating: 4,
        comment: "Professional staff, fair negotiations",
        date: "2024-01-18",
        helpful: 23,
      },
    ],
  },
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const dealerName = searchParams.get("name")
    const dealerId = searchParams.get("id")

    // Normalize dealer name to key
    const key = (dealerName || dealerId || "").toLowerCase().replace(/\s+/g, "-")

    // Return dealer data or default
    const dealerData = dealerRatings[key] || {
      name: dealerName || "Unknown Dealer",
      overallRating: 3.5,
      totalReviews: 0,
      transparency: 3.5,
      pressure: 3.5,
      honesty: 3.5,
      experience: 3.5,
      redFlags: ["No community data available yet"],
      recentReviews: [],
    }

    return NextResponse.json({
      success: true,
      data: dealerData,
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch dealer ratings" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { dealerName, rating, transparency, pressure, honesty, experience, comment } = body

    // In production, this would save to database
    console.log("[v0] New dealer rating submitted:", { dealerName, rating, comment })

    return NextResponse.json({
      success: true,
      message: "Rating submitted successfully",
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to submit rating" }, { status: 500 })
  }
}
