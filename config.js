// API Configuration for CarBuyer's Ally Extension
// Update this URL based on your deployment

// For local development, use: http://localhost:3000
// For production, use your deployed Vercel URL
const API_BASE_URL = "http://localhost:3000"

// Export for use in other extension files
if (typeof module !== "undefined" && module.exports) {
  module.exports = { API_BASE_URL }
}
