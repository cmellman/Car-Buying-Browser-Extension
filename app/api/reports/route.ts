import { type NextRequest, NextResponse } from "next/server"

// Mock reports database
const reports = [
  {
    id: "1",
    type: "hidden_fees",
    dealership: "Sunset Auto Sales",
    description: 'Added $1,500 "documentation fee" not mentioned until signing',
    date: "2024-01-15",
    verified: true,
    upvotes: 23,
  },
  {
    id: "2",
    type: "bait_switch",
    dealership: "City Motors",
    description: 'Advertised car was "just sold", pushed higher priced alternative',
    date: "2024-01-12",
    verified: false,
    upvotes: 15,
  },
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const dealership = searchParams.get("dealership")

    const filteredReports = dealership
      ? reports.filter((r) => r.dealership.toLowerCase().includes(dealership.toLowerCase()))
      : reports

    return NextResponse.json({
      success: true,
      data: filteredReports,
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch reports" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { type, dealership, salesperson, description } = body

    // In production, this would save to database
    console.log("[v0] New report submitted:", { type, dealership, salesperson, description })

    return NextResponse.json({
      success: true,
      message: "Report submitted successfully",
      data: {
        id: Date.now().toString(),
        type,
        dealership,
        salesperson,
        description,
        date: new Date().toISOString(),
        verified: false,
        upvotes: 0,
      },
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to submit report" }, { status: 500 })
  }
}
