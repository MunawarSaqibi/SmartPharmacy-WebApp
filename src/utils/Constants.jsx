// Centralized app constants: routes and assets
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  DASHBOARD: '/dashboard',
  MEDICINES: '/medicines',
  INVENTORY: '/inventory',
  EXPIRY: '/expiry',
  BILLING: '/billing',
  REPORTS: '/reports',
  PRINT_BILL: '/print'
}

// Placeholder logo URL(s) — replace with your actual assets
export const LOGO_URL = 'https://via.placeholder.com/160x80?text=Logo'

// Local storage keys
export const STORAGE_KEYS = {
  USER: 'sp_user',
  MEDICINES: 'sp_medicines_v1',
  REPORTS: 'sp_reports_v1'
}

export const PHARMACY = {
  name: 'Smart Pharmacy',
  address: '123 Main Street, Your City',
  phone: '+1-555-123-4567',
  gst: 'GSTIN: 00AAAAA0000A1Z5'
}

export default { ROUTES, LOGO_URL, STORAGE_KEYS }
