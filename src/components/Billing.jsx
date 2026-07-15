import React, { useEffect, useMemo, useState } from 'react'
import { medicines as sampleMedicines } from '../utils/sampleData'
import { STORAGE_KEYS, ROUTES } from '../utils/Constants'
import { fetchDrugNames } from '../utils/api'
import { useNavigate } from 'react-router-dom'

export default function Billing() {
	const [items, setItems] = useState([])
	const [query, setQuery] = useState('')
	const [cart, setCart] = useState({})
	const [selected, setSelected] = useState('')
	const [qty, setQty] = useState(1)
	const [suggestions, setSuggestions] = useState([])
	const [loadingSug, setLoadingSug] = useState(false)
	const [selectedName, setSelectedName] = useState('')
	const [discount, setDiscount] = useState(0)
	const [customerName, setCustomerName] = useState('')
	const [customerPhone, setCustomerPhone] = useState('')
	const [pharmacyEmail, setPharmacyEmail] = useState('')
	const [settingsLoaded, setSettingsLoaded] = useState(false)

	useEffect(() => {
		try {
			const raw = localStorage.getItem(STORAGE_KEYS.MEDICINES)
			if (raw) setItems(JSON.parse(raw))
			else setItems(sampleMedicines)
		} catch (e) { setItems(sampleMedicines) }
	}, [])

	useEffect(() => {
		try {
			const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS)
			if (raw) {
				const s = JSON.parse(raw)
				setPharmacyEmail(s.pharmacyEmail || '')
			}
		} catch (e) {}
		setSettingsLoaded(true)
	}, [])

	const list = useMemo(() => {
		function isExpired(m) {
			if (!m || !m.expiry) return false
			if (m.expiry === '-' || m.expiry === '') return false
			const t = Date.parse(m.expiry)
			if (isNaN(t)) return false
			const today = new Date()
			today.setHours(0,0,0,0)
			return t < today.getTime()
		}

		return items.filter((m) => !isExpired(m) && m.name.toLowerCase().includes(query.toLowerCase()))
	}, [items, query])

	// debounce query -> suggestions
	useEffect(() => {
		let id = null
		if (query && query.length >= 3) {
			setLoadingSug(true)
			id = setTimeout(async () => {
				try {
					const res = await fetchDrugNames(query)
						setSuggestions(res)
				} catch (e) {
					setSuggestions([])
				} finally { setLoadingSug(false) }
			}, 450)
		} else {
			setSuggestions([])
		}

		return () => { if (id) clearTimeout(id) }
	}, [query])

	function addToCart(id, amount = 1) {
		if (!id) return
		const m = items.find(x => x.id === id)
		if (m && m.expiry && m.expiry !== '-') {
			const t = Date.parse(m.expiry)
			const today = new Date(); today.setHours(0,0,0,0)
			if (!isNaN(t) && t < today.getTime()) {
				alert('This medicine is expired and cannot be added to bill')
				return
			}
		}
		setCart((c) => ({ ...c, [id]: (c[id] || 0) + amount }))
	}

	function addCustomToCart(name, amount = 1) {
		const tempId = `X-${Date.now()}`
		const custom = { id: tempId, name, price: 0, stock: 0, batch: '-', expiry: '-' }
		setItems((it) => [custom, ...it])
		setCart((c) => ({ ...c, [tempId]: (c[tempId] || 0) + amount }))
		setSelectedName('')
	}

	 function setCartQty(id, qty) {
	 	setCart((c) => ({ ...c, [id]: qty }))
	 }

	function handleAddForm(e) {
		e && e.preventDefault()
		if (!selected && !selectedName) return alert('Select medicine')
		if (selected) addToCart(selected, Math.max(1, Number(qty || 1)))
		else addCustomToCart(selectedName, Math.max(1, Number(qty || 1)))
		setQty(1)
	}

	 const billItems = useMemo(() => {
		function isExpired(m) {
			if (!m || !m.expiry) return false
			if (m.expiry === '-' || m.expiry === '') return false
			const t = Date.parse(m.expiry)
			if (isNaN(t)) return false
			const today = new Date()
			today.setHours(0,0,0,0)
			return t < today.getTime()
		}

		return Object.entries(cart).map(([id, qty]) => {
			const m = items.find((x) => x.id === id)
			return { ...m, qty }
		}).filter(Boolean).filter(it => !isExpired(it))
	}, [cart, items])

	const total = billItems.reduce((s, it) => s + (it.price || 0) * (it.qty || 0), 0)
	const discountAmount = (Number(discount) > 0) ? (total * Number(discount) / 100) : 0
	const finalTotal = Math.max(0, total - discountAmount)

	 const navigate = useNavigate()

	 function generateBill() {
		if (billItems.length === 0) return alert('Add items to bill')
		// decrement stock for real medicines and save
		try {
			const rawItems = localStorage.getItem(STORAGE_KEYS.MEDICINES)
			const store = rawItems ? JSON.parse(rawItems) : sampleMedicines.slice()
			const updated = store.map((it) => {
				// do not decrement stock for expired items
				let qty = cart[it.id] || 0
				if (it && it.expiry && it.expiry !== '-') {
					const t = Date.parse(it.expiry)
					const today = new Date(); today.setHours(0,0,0,0)
					if (!isNaN(t) && t < today.getTime()) {
						qty = 0
					}
				}
				if (qty > 0) return { ...it, stock: Math.max(0, (it.stock || 0) - qty), lastUpdated: new Date().toLocaleString() }
				return it
			})
			localStorage.setItem(STORAGE_KEYS.MEDICINES, JSON.stringify(updated))
			// also update local state
			setItems(updated)
		} catch (e) { console.warn('update stock failed', e) }

		const report = {
			id: `B-${Date.now()}`,
			type: 'Bill',
			generatedAt: new Date().toISOString(),
			customerName: customerName.trim() || undefined,
			customerPhone: customerPhone.trim() || undefined,
			items: billItems,
			total,
			discount: Number(discount) || 0,
			finalTotal
		}

		const raw = localStorage.getItem(STORAGE_KEYS.REPORTS)
		const arr = raw ? JSON.parse(raw) : []
		arr.unshift(report)
		localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(arr))
		setCart({})
		// navigate to printable bill view
		navigate(`${ROUTES.PRINT_BILL}/${report.id}`)
	}

	function sendBillByEmail(report) {
		const to = pharmacyEmail || 'pharmacy@example.com'
		const subject = `Bill ${report.id}`
		let body = `Bill ID: ${report.id}\nDate: ${new Date(report.generatedAt).toLocaleString()}\n\nItems:\n`
		report.items.forEach((it) => {
			body += `${it.name} x ${it.qty} @ ${it.price} = ${((it.price||0)*(it.qty||0)).toFixed(2)}\n`
		})
		body += `\nTotal: ${report.total.toFixed(2)}\nDiscount: ${report.discount || 0}%\nFinal: ${report.finalTotal.toFixed(2)}`
		const mailto = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
		window.location.href = mailto
	}

	return (
		<div className="billing-page" style={{ display: 'flex', gap: 18 }}>
			<div style={{ flex: 1 }}>
				<h3>Select Medicine</h3>
				<input placeholder="Search medicine..." value={query} onChange={(e) => setQuery(e.target.value)} />
				{loadingSug && <div style={{ fontSize: 13, color: '#6b7280' }}>Searching...</div>}
				{suggestions && suggestions.length > 0 && (
					<div style={{ border: '1px solid #e6e9ee', background: '#fff', marginTop: 6, borderRadius: 6, maxHeight: 200, overflow: 'auto' }}>
						{suggestions.map((s) => (
							<div key={s} style={{ padding: '8px 10px', cursor: 'pointer' }} onClick={() => {
								// if there is a local match, select it, otherwise use name as custom
								const found = items.find(it => it.name.toLowerCase() === s.toLowerCase())
								if (found) {
									const t = Date.parse(found.expiry)
									const today = new Date(); today.setHours(0,0,0,0)
									if (found.expiry && found.expiry !== '-' && !isNaN(t) && t < today.getTime()) {
										alert('Selected medicine is expired and cannot be used')
										return
									}
									setSelected(found.id)
									setSelectedName('')
								} else {
									setSelected('')
									setSelectedName(s)
								}
								setQuery(s)
							}}>{s}</div>
						))}
					</div>
				)}
				<form onSubmit={handleAddForm} style={{ marginBottom: 10, display: 'flex', gap: 8, alignItems: 'center' }}>
					<select value={selected} onChange={(e) => { setSelected(e.target.value); setSelectedName('') }} style={{ flex: 1, padding: 8 }}>
						<option value="">Select medicine...</option>
						{items.filter(m => {
							if (!m || !m.expiry) return true
							if (m.expiry === '-') return true
							const t = Date.parse(m.expiry)
							if (isNaN(t)) return true
							const today = new Date(); today.setHours(0,0,0,0)
							return t >= today.getTime()
						}).map((m) => (
							<option value={m.id} key={m.id}>{m.name} - ₹{m.price.toFixed(2)}</option>
						))}
					</select>
					<input type="number" min="1" value={qty} onChange={(e) => setQty(e.target.value)} style={{ width: 80, padding: 8 }} />
					<button className="btn" type="submit">Add</button>
				</form>
				<div style={{ marginTop: 10 }}>
					{list.map((m) => (
						<div key={m.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #eef2f7' }}>
							<div>
								<div style={{ fontWeight: 600 }}>{m.name}</div>
								<div style={{ color: '#6b7280' }}>₹ {m.price.toFixed(2)} • Stock: {m.stock}</div>
							</div>
							<div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
								<button className="btn" onClick={() => addToCart(m.id)}>+</button>
							</div>
						</div>
					))}
				</div>
			</div>

			<div style={{ width: 360 }}>
				<h3>Bill Summary</h3>
				<div style={{ background: '#fff', padding: 12, borderRadius: 8 }}>
					<label style={{ display: 'block', marginBottom: 8 }}>
						Discount (%)
						<input type="number" value={discount} onChange={(e) => setDiscount(e.target.value)} style={{ width: '100%', padding: 8, marginTop: 6 }} />
					</label>
					{billItems.length === 0 && <div>No items added</div>}
					{billItems.map((it) => (
						<div key={it.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 8, padding: '6px 0' }}>
							<div>
								<div style={{ fontWeight: 600 }}>{it.name}</div>
								<div style={{ color: '#6b7280' }}>₹ {it.price.toFixed(2)}</div>
							</div>
							<div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
								<button className="btn" onClick={() => setCartQty(it.id, Math.max(0, (cart[it.id] || 0) - 1))}>-</button>
								<input value={cart[it.id] || 0} onChange={(e) => setCartQty(it.id, Math.max(0, Number(e.target.value || 0)))} style={{ width: 48, textAlign: 'center' }} />
								<div style={{ minWidth: 70, textAlign: 'right' }}>₹ {(it.price * (cart[it.id] || 0)).toFixed(2)}</div>
							</div>
						</div>
					))}

					<div style={{ borderTop: '1px solid #eef2f7', paddingTop: 8, marginTop: 8, display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
						<div>Total</div>
						<div>₹ {total.toFixed(2)}</div>
					</div>

					{Number(discount) > 0 && (
						<div style={{ marginTop: 8, display: 'flex', justifyContent: 'space-between' }}>
							<div>Discount ({discount}%)</div>
							<div>- ₹ {((total * Number(discount)) / 100).toFixed(2)}</div>
						</div>
					)}

					<div style={{ marginTop: 8, display: 'flex', justifyContent: 'space-between', fontSize: 18, fontWeight: 800 }}>
						<div>Final Amount</div>
						<div>₹ {finalTotal.toFixed(2)}</div>
					</div>

<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>
				<div>
					<label style={{ display: 'block', marginBottom: 6 }}>Customer Name</label>
					<input value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Optional customer name" style={{ width: '100%', padding: 8 }} />
				</div>
				<div>
					<label style={{ display: 'block', marginBottom: 6 }}>Customer Phone</label>
					<input value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} placeholder="Optional phone number" style={{ width: '100%', padding: 8 }} />
				</div>
			</div>
			<div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
				<button className="btn" onClick={() => setCart({})}>Clear</button>
				<button className="btn primary" onClick={generateBill}>Generate Bill</button>
			</div>

					<div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
						<button className="btn" onClick={() => {
							const raw = localStorage.getItem(STORAGE_KEYS.REPORTS)
							const arr = raw ? JSON.parse(raw) : []
							if (arr.length === 0) return alert('No bill available to send')
							const last = arr.find(r => r.type === 'Bill')
							if (!last) return alert('No bill report to send')
							sendBillByEmail(last)
						}}>Send Last Bill by Email</button>
					</div>

					{settingsLoaded && (
						<div style={{ marginTop: 12 }}>
							<label>Pharmacy Email</label>
							<div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
								<input value={pharmacyEmail} onChange={(e) => setPharmacyEmail(e.target.value)} style={{ flex: 1, padding: 8 }} />
								<button className="btn" onClick={() => {
									const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS)
									const s = raw ? JSON.parse(raw) : {}
									s.pharmacyEmail = pharmacyEmail
									localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(s))
									alert('Pharmacy email saved')
								}}>Save</button>
							</div>
						</div>
					)}
				</div>
			</div>
		</div>
	)
}
