// Declare chrome variable
const chrome = window.chrome

// Check if current tab is a car listing page
async function checkCurrentPage() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })

  const carSites = ["cars.com", "autotrader.com", "cargurus.com", "carfax.com", "kbb.com", "craigslist.org"]

  const isCarSite = carSites.some((site) => tab.url.includes(site))

  const statusDot = document.getElementById("statusDot")
  const statusText = document.getElementById("statusText")

  if (isCarSite) {
    statusDot.classList.remove("inactive")
    statusText.textContent = "Active on car listing page"
  } else {
    statusDot.classList.add("inactive")
    statusText.textContent = "Not on a car listing page"
  }

  return { tab, isCarSite }
}

// Toggle sidebar
document.getElementById("toggleSidebar").addEventListener("click", async () => {
  const { tab, isCarSite } = await checkCurrentPage()

  if (!isCarSite) {
    alert("Please navigate to a car listing page first")
    return
  }

  chrome.tabs.sendMessage(tab.id, { action: "toggleSidebar" })
  window.close()
})

// Open buyer's guide
document.getElementById("openGuide").addEventListener("click", () => {
  chrome.tabs.create({ url: "https://carbuyers-ally.com/guide" })
})

// View dealer ratings
document.getElementById("viewRatings").addEventListener("click", async () => {
  const { tab, isCarSite } = await checkCurrentPage()

  if (!isCarSite) {
    chrome.tabs.create({ url: "https://carbuyers-ally.com/ratings" })
  } else {
    chrome.tabs.sendMessage(tab.id, { action: "showRatings" })
    window.close()
  }
})

// Report issue
document.getElementById("reportIssue").addEventListener("click", async () => {
  const { tab } = await checkCurrentPage()
  chrome.tabs.sendMessage(tab.id, { action: "showReportForm" })
  window.close()
})

// Initialize
checkCurrentPage()
