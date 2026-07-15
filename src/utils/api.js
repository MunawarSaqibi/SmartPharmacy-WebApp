// Simple API helper for Dailymed drug names with caching
const BASE = 'https://dailymed.nlm.nih.gov/dailymed/services/v2/drugnames.json'

async function fetchDrugNames(query) {
  if (!query || query.length < 2) return []
  const cacheKey = `dm_cache_${query.toLowerCase()}`
  try {
    const raw = localStorage.getItem(cacheKey)
    if (raw) {
      try { return JSON.parse(raw) } catch {}
    }
  } catch {}

  try {
    const url = `${BASE}?name=${encodeURIComponent(query)}&pagesize=30`
    const res = await fetch(url)
    if (!res.ok) return []
    const data = await res.json()
    const names = (data?.data || []).map((d) => d.drug_name).filter(Boolean)
    try { localStorage.setItem(cacheKey, JSON.stringify(names)) } catch {}
    return names
  } catch (e) {
    console.warn('fetchDrugNames error', e)
    return []
  }
}

export { fetchDrugNames }
