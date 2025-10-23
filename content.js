// Detect car listing information from the page
function detectCarListing() {
  const url = window.location.href
  const hostname = window.location.hostname

  // Extract car information based on the site
  const carInfo = {
    make: "",
    model: "",
    year: "",
    price: "",
    vin: "",
    dealer: "",
    url: url,
    source: hostname,
  }

  // Cars.com detection
  if (hostname.includes("cars.com")) {
    carInfo.price = document.querySelector(".primary-price")?.textContent?.trim() || ""
    carInfo.make = document.querySelector('[data-qa="make"]')?.textContent?.trim() || ""
    carInfo.model = document.querySelector('[data-qa="model"]')?.textContent?.trim() || ""
    carInfo.year = document.querySelector('[data-qa="year"]')?.textContent?.trim() || ""
    carInfo.vin = document.querySelector('[data-qa="vin"]')?.textContent?.trim() || ""
  }

  // AutoTrader detection
  else if (hostname.includes("autotrader.com")) {
    carInfo.price = document.querySelector(".first-price")?.textContent?.trim() || ""
    const title = document.querySelector(".listing-title")?.textContent?.trim() || ""
    const parts = title.split(" ")
    carInfo.year = parts[0] || ""
    carInfo.make = parts[1] || ""
    carInfo.model = parts.slice(2).join(" ") || ""
  }

  // CarGurus detection
  else if (hostname.includes("cargurus.com")) {
    carInfo.price = document.querySelector(".price-section")?.textContent?.trim() || ""
    const heading = document.querySelector("h1")?.textContent?.trim() || ""
    const parts = heading.split(" ")
    carInfo.year = parts[0] || ""
    carInfo.make = parts[1] || ""
    carInfo.model = parts.slice(2).join(" ") || ""
  }

  return carInfo
}

// Create and inject sidebar
function createSidebar() {
  if (document.getElementById("carbuyers-ally-sidebar")) {
    return
  }

  const sidebar = document.createElement("div")
  sidebar.id = "carbuyers-ally-sidebar"
  sidebar.className = "cba-sidebar cba-hidden"

  const carInfo = detectCarListing()

  sidebar.innerHTML = `
    <div class="cba-sidebar-header">
      <div class="cba-logo">
        <span class="cba-logo-icon">🚗</span>
        <span class="cba-logo-text">CarBuyer's Ally</span>
      </div>
      <button class="cba-close-btn" id="cba-close">✕</button>
    </div>
    
    <div class="cba-sidebar-content">
      <div class="cba-section">
        <h3 class="cba-section-title">📊 Price Analysis</h3>
        <div class="cba-price-card">
          <div class="cba-current-price">
            <span class="cba-label">Listed Price</span>
            <span class="cba-value">${carInfo.price || "N/A"}</span>
          </div>
          <div class="cba-price-comparison">
            <div class="cba-stat">
              <span class="cba-stat-label">Market Average</span>
              <span class="cba-stat-value cba-loading">Loading...</span>
            </div>
            <div class="cba-stat">
              <span class="cba-stat-label">Fair Price Range</span>
              <span class="cba-stat-value cba-loading">Loading...</span>
            </div>
            <div class="cba-stat">
              <span class="cba-stat-label">Price Rating</span>
              <span class="cba-stat-value cba-loading">Loading...</span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="cba-section">
        <h3 class="cba-section-title">⭐ Dealer Rating</h3>
        <div class="cba-dealer-card cba-loading">
          <div class="cba-dealer-info">
            <div class="cba-dealer-name">Loading dealer info...</div>
            <div class="cba-dealer-rating">
              <span class="cba-stars">★★★★★</span>
              <span class="cba-rating-text">0.0 (0 reviews)</span>
            </div>
          </div>
          <button class="cba-btn cba-btn-secondary cba-btn-sm">View Details</button>
        </div>
      </div>
      
      <div class="cba-section">
        <h3 class="cba-section-title">🚩 Community Reports</h3>
        <div class="cba-reports-card">
          <div class="cba-report-stat">
            <span class="cba-report-count cba-loading">0</span>
            <span class="cba-report-label">Reports</span>
          </div>
          <button class="cba-btn cba-btn-outline cba-btn-sm" id="cba-view-reports">View Reports</button>
        </div>
      </div>
      
      <div class="cba-section">
        <h3 class="cba-section-title">📚 Quick Tips</h3>
        <div class="cba-tips">
          <div class="cba-tip">
            <span class="cba-tip-icon">💡</span>
            <span class="cba-tip-text">Always negotiate below the listed price</span>
          </div>
          <div class="cba-tip">
            <span class="cba-tip-icon">🔍</span>
            <span class="cba-tip-text">Check the vehicle history report</span>
          </div>
          <div class="cba-tip">
            <span class="cba-tip-icon">🤝</span>
            <span class="cba-tip-text">Get pre-approved financing first</span>
          </div>
        </div>
        <button class="cba-btn cba-btn-primary" id="cba-open-guide">Open Full Guide</button>
      </div>
      
      <div class="cba-section">
        <button class="cba-btn cba-btn-danger" id="cba-report-issue">
          🚩 Report Suspicious Activity
        </button>
      </div>
    </div>
  `

  document.body.appendChild(sidebar)

  // Add event listeners
  document.getElementById("cba-close").addEventListener("click", () => {
    sidebar.classList.add("cba-hidden")
  })

  document.getElementById("cba-open-guide").addEventListener("click", () => {
    window.chrome.runtime.sendMessage({ action: "openGuide" })
  })

  document.getElementById("cba-report-issue").addEventListener("click", () => {
    showReportForm()
  })

  document.getElementById("cba-view-reports").addEventListener("click", () => {
    showReportsModal()
  })

  // Load data
  loadPriceComparison(carInfo)
  loadDealerRating(carInfo)
  loadCommunityReports(carInfo)
}

// Load price comparison data
async function loadPriceComparison(carInfo) {
  try {
    const response = await fetch("http://localhost:3000/api/listings/compare", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(carInfo),
    })

    const data = await response.json()

    // Update UI with real data
    const stats = document.querySelectorAll(".cba-stat-value")
    stats[0].textContent = data.marketAverage || "N/A"
    stats[0].classList.remove("cba-loading")

    stats[1].textContent = data.fairPriceRange || "N/A"
    stats[1].classList.remove("cba-loading")

    stats[2].textContent = data.priceRating || "N/A"
    stats[2].classList.remove("cba-loading")

    if (data.priceRating === "Great Deal") {
      stats[2].style.color = "#10b981"
    } else if (data.priceRating === "Fair Price") {
      stats[2].style.color = "#f59e0b"
    } else {
      stats[2].style.color = "#ef4444"
    }
  } catch (error) {
    console.error("[v0] Error loading price comparison:", error)
  }
}

// Load dealer rating
async function loadDealerRating(carInfo) {
  try {
    const dealerName = carInfo.dealer || "Unknown Dealer"
    const response = await fetch(`http://localhost:3000/api/dealers/ratings?name=${encodeURIComponent(dealerName)}`)
    const result = await response.json()
    const data = result.data

    const dealerCard = document.querySelector(".cba-dealer-card")
    dealerCard.classList.remove("cba-loading")
    dealerCard.innerHTML = `
      <div class="cba-dealer-info">
        <div class="cba-dealer-name">${data.name || "Unknown Dealer"}</div>
        <div class="cba-dealer-rating">
          <span class="cba-stars">${"★".repeat(Math.floor(data.overallRating || 0))}${"☆".repeat(5 - Math.floor(data.overallRating || 0))}</span>
          <span class="cba-rating-text">${data.overallRating?.toFixed(1) || 0} (${data.totalReviews || 0} reviews)</span>
        </div>
      </div>
      <button class="cba-btn cba-btn-secondary cba-btn-sm">View Details</button>
    `
  } catch (error) {
    console.error("[v0] Error loading dealer rating:", error)
  }
}

// Load community reports
async function loadCommunityReports(carInfo) {
  try {
    const dealerName = carInfo.dealer || ""
    const response = await fetch(`http://localhost:3000/api/reports?dealership=${encodeURIComponent(dealerName)}`)
    const result = await response.json()

    const reportCount = document.querySelector(".cba-report-count")
    reportCount.textContent = result.data?.length || 0
    reportCount.classList.remove("cba-loading")

    if ((result.data?.length || 0) > 0) {
      reportCount.style.color = "#ef4444"
    }
  } catch (error) {
    console.error("[v0] Error loading community reports:", error)
  }
}

// Show report form
function showReportForm() {
  const modal = document.createElement("div")
  modal.className = "cba-modal"
  modal.innerHTML = `
    <div class="cba-modal-content">
      <div class="cba-modal-header">
        <h3>Report Suspicious Activity</h3>
        <button class="cba-close-btn" id="cba-close-modal">✕</button>
      </div>
      <div class="cba-modal-body">
        <form id="cba-report-form">
          <div class="cba-form-group">
            <label>Type of Issue</label>
            <select name="type" required>
              <option value="">Select an issue</option>
              <option value="hidden_fees">Hidden Fees</option>
              <option value="bait_switch">Bait and Switch</option>
              <option value="false_advertising">False Advertising</option>
              <option value="pressure_tactics">Pressure Tactics</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div class="cba-form-group">
            <label>Description</label>
            <textarea name="description" rows="4" required placeholder="Please describe what happened..."></textarea>
          </div>
          <div class="cba-form-actions">
            <button type="button" class="cba-btn cba-btn-secondary" id="cba-cancel-report">Cancel</button>
            <button type="submit" class="cba-btn cba-btn-danger">Submit Report</button>
          </div>
        </form>
      </div>
    </div>
  `

  document.body.appendChild(modal)

  document.getElementById("cba-close-modal").addEventListener("click", () => {
    modal.remove()
  })

  document.getElementById("cba-cancel-report").addEventListener("click", () => {
    modal.remove()
  })

  document.getElementById("cba-report-form").addEventListener("submit", async (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const data = Object.fromEntries(formData)

    const carInfo = detectCarListing()

    try {
      await fetch("http://localhost:3000/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          dealership: carInfo.dealer,
          url: window.location.href,
          timestamp: new Date().toISOString(),
        }),
      })

      alert("Report submitted successfully. Thank you for helping the community!")
      modal.remove()
      // Reload reports
      loadCommunityReports(carInfo)
    } catch (error) {
      console.error("[v0] Error submitting report:", error)
      alert("Failed to submit report. Please try again.")
    }
  })
}

// Show reports modal
function showReportsModal() {
  // Similar implementation to showReportForm but displays existing reports
  alert("Reports modal - to be implemented")
}

// Listen for messages from popup
window.chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "toggleSidebar") {
    const sidebar = document.getElementById("carbuyers-ally-sidebar")
    if (sidebar) {
      sidebar.classList.toggle("cba-hidden")
    } else {
      createSidebar()
    }
  } else if (request.action === "showRatings") {
    createSidebar()
    // Scroll to ratings section
  } else if (request.action === "showReportForm") {
    showReportForm()
  }
})

// Auto-inject sidebar on car listing pages
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", createSidebar)
} else {
  createSidebar()
}
