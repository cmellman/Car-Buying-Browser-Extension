import { type NextRequest, NextResponse } from "next/server"

const buyerTips = [
  {
    id: "1",
    category: "negotiation",
    title: "Never Negotiate on Monthly Payment",
    content:
      "Always negotiate the total price of the vehicle, not the monthly payment. Dealers can manipulate loan terms to make any payment work.",
    importance: "critical",
  },
  {
    id: "2",
    category: "inspection",
    title: "Get an Independent Inspection",
    content:
      "Always have a trusted mechanic inspect used vehicles before purchase. The $100-200 cost can save you thousands.",
    importance: "high",
  },
  {
    id: "3",
    category: "financing",
    title: "Get Pre-Approved Financing",
    content:
      "Secure financing from your bank or credit union before visiting dealers. This gives you leverage and a baseline to compare dealer financing.",
    importance: "high",
  },
  {
    id: "4",
    category: "fees",
    title: "Question Every Fee",
    content:
      "Dealer fees beyond tax, title, and registration are often negotiable or unnecessary. Ask for itemized breakdown and challenge questionable charges.",
    importance: "critical",
  },
  {
    id: "5",
    category: "timing",
    title: "Shop at Month/Quarter End",
    content:
      "Dealers have sales quotas. Shopping at the end of the month or quarter can give you more negotiating power.",
    importance: "medium",
  },
  {
    id: "6",
    category: "research",
    title: "Know the Market Value",
    content:
      "Research the fair market value using KBB, Edmunds, and recent sales data. Walk away from deals significantly above market.",
    importance: "critical",
  },
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get("category")

    const filteredTips = category ? buyerTips.filter((t) => t.category === category) : buyerTips

    return NextResponse.json({
      success: true,
      data: filteredTips,
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch tips" }, { status: 500 })
  }
}
