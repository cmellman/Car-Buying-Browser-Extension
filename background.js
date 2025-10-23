// Background service worker for CarBuyer's Ally

// Listen for extension installation
window.chrome.runtime.onInstalled.addListener(() => {
  console.log("[v0] CarBuyer's Ally extension installed")

  // Set default settings
  window.chrome.storage.sync.set({
    autoShowSidebar: true,
    priceAlerts: true,
    dealerRatingThreshold: 3.0,
  })
})

// Listen for messages from content scripts and popup
window.chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "openGuide") {
    window.chrome.tabs.create({ url: "https://carbuyers-ally.com/guide" })
  } else if (request.action === "fetchPriceData") {
    // Fetch price comparison data
    fetchPriceData(request.carInfo).then(sendResponse)
    return true // Keep message channel open for async response
  } else if (request.action === "fetchDealerRating") {
    // Fetch dealer rating
    fetchDealerRating(request.dealerInfo).then(sendResponse)
    return true
  }
})

// Fetch price comparison data from API
async function fetchPriceData(carInfo) {
  try {
    const response = await window.fetch("http://localhost:3000/api/listings/compare", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(carInfo),
    })

    return await response.json()
  } catch (error) {
    console.error("[v0] Error fetching price data:", error)
    return { error: "Failed to fetch price data" }
  }
}

// Fetch dealer rating from API
async function fetchDealerRating(dealerInfo) {
  try {
    const params = new URLSearchParams()
    if (dealerInfo.name) params.append("name", dealerInfo.name)
    if (dealerInfo.id) params.append("id", dealerInfo.id)

    const response = await window.fetch(`http://localhost:3000/api/dealers/ratings?${params.toString()}`)
    return await response.json()
  } catch (error) {
    console.error("[v0] Error fetching dealer rating:", error)
    return { error: "Failed to fetch dealer rating" }
  }
}

// Monitor tab updates to detect car listing pages
window.chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === "complete" && tab.url) {
    const carSites = ["cars.com", "autotrader.com", "cargurus.com", "carfax.com", "kbb.com", "craigslist.org"]

    const isCarSite = carSites.some((site) => tab.url.includes(site))

    if (isCarSite) {
      // Show page action badge
      window.chrome.action.setBadgeText({ text: "✓", tabId: tabId })
      window.chrome.action.setBadgeBackgroundColor({ color: "#10b981", tabId: tabId })
    }
  }
})
