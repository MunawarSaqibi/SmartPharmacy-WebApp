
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


export const LOGO_URL ="https://tse3.mm.bing.net/th/id/OIP.Kd9wQkCet4NPGwzm3qgIoQHaF7?r=0&w=626&h=501&rs=1&pid=ImgDetMain&o=7&rm=3";


// Local storage keys
export const STORAGE_KEYS = {
  USER: 'sp_user',
  MEDICINES: 'sp_medicines_v1',
  REPORTS: 'sp_reports_v1',
  SETTINGS: 'sp_settings_v1'
}

export const PHARMACY = {
  name: 'Smart Pharmacy',
  address: '123 Main Street, Your City',
  phone: '+1-555-123-4567',
  gst: 'GSTIN: 00AAAAA0000A1Z5'
}

export const DEFAULT_SETTINGS = {
  pharmacyEmail: 'pharmacy@example.com'
}

export default { ROUTES, LOGO_URL, STORAGE_KEYS }
