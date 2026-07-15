import React, { useEffect, useMemo, useState } from 'react'
import { medicines as sampleMedicines } from '../utils/sampleData'

const STORAGE_KEY = 'sp_medicines_v1'

export default function Inventory() {
	const [items, setItems] = useState([])
	const [edited, setEdited] = useState({})
	const [query, setQuery] = useState('')

	useEffect(() => {
		try {
			const raw = localStorage.getItem(STORAGE_KEY)
			if (raw) setItems(JSON.parse(raw))
			else setItems(sampleMedicines)
		} catch (e) {
			setItems(sampleMedicines)
		}

		function onStorage(e) {
			if (e.key === STORAGE_KEY) {
				try { setItems(JSON.parse(e.newValue)) } catch { }
			}
		}
		window.addEventListener('storage', onStorage)
		return () => window.removeEventListener('storage', onStorage)
	}, [])

	useEffect(() => {
		// keep edited map in sync when items change
		const map = {}
		items.forEach((it) => { map[it.id] = it.stock })
		setEdited(map)
	}, [items.length])

	const totals = useMemo(() => {
		const totalValue = items.reduce((s, it) => s + (it.price || 0) * (it.stock || 0), 0)
		const totalQty = items.reduce((s, it) => s + (it.stock || 0), 0)
		const lowStock = items.filter((it) => (it.stock || 0) > 0 && it.stock < 10).length
		const outOfStock = items.filter((it) => (it.stock || 0) === 0).length
		return { totalValue, totalQty, lowStock, outOfStock }
	}, [items])

	function handleChange(id, value) {
		const v = parseInt(value === '' ? 0 : value, 10)
		setEdited((e) => ({ ...e, [id]: Number.isNaN(v) ? 0 : v }))
	}

	function saveChanges() {
		const updated = items.map((it) => ({ ...it, stock: edited[it.id] ?? it.stock }))
		setItems(updated)
		localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
	}

	function resetToSample() {
		localStorage.removeItem(STORAGE_KEY)
		setItems(sampleMedicines)
	}

	return (
		<div className="inventory-page">
			<header className="page-header">
				<h2>Inventory Management</h2>
			</header>

			<div style={{ marginBottom: 12, display: 'flex', gap: 8, alignItems: 'center' }}>
				<input placeholder="Search by name or batch..." value={query} onChange={(e) => setQuery(e.target.value)} />
				<button className="btn" onClick={() => { setQuery('') }}>Clear</button>
			</div>

			<section className="stats-grid" style={{ marginBottom: 18 }}>
				<div className="stat-card">
					<div className="stat-top">
						<div className="stat-value">₹ {totals.totalValue.toLocaleString()}</div>
					</div>
					<div className="stat-title">Total Stock Value</div>
				</div>

				<div className="stat-card">
					<div className="stat-top"><div className="stat-value">{totals.totalQty}</div></div>
					<div className="stat-title">Total Quantity</div>
				</div>

				<div className="stat-card">
					<div className="stat-top"><div className="stat-value">{totals.lowStock}</div></div>
					<div className="stat-title">Low Stock Items</div>
				</div>

				<div className="stat-card">
					<div className="stat-top"><div className="stat-value">{totals.outOfStock}</div></div>
					<div className="stat-title">Out Of Stock</div>
				</div>
			</section>

			<section className="table-card">
				<h4>Stock Overview</h4>
				<div style={{ overflowX: 'auto' }}>
					<table>
						<thead>
							<tr>
								<th>Medicine Name</th>
								<th>Batch No.</th>
								<th>Quantity</th>
								<th>Unit</th>
								<th>Status</th>
								<th>Last Updated</th>
							</tr>
						</thead>
						<tbody>
							{items.filter((it) => it.name.toLowerCase().includes(query.toLowerCase()) || (it.batch||'').toLowerCase().includes(query.toLowerCase())).map((it) => (
								<tr key={it.id}>
									<td>{it.name}</td>
									<td>{it.batch ?? '-'}</td>
									<td>
										<input
											type="number"
											min="0"
											value={edited[it.id] ?? it.stock}
											onChange={(e) => handleChange(it.id, e.target.value)}
											style={{ width: 80, padding: '6px 8px', borderRadius: 6, border: '1px solid #e6e9ee' }}
										/>
									</td>
									<td>{it.unit ?? 'Strip'}</td>
									<td>{(edited[it.id] ?? it.stock) === 0 ? 'Out of Stock' : (edited[it.id] ?? it.stock) < 10 ? 'Low Stock' : 'In Stock'}</td>
									<td>{it.lastUpdated ?? '-'}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>

				<div style={{ marginTop: 12, display: 'flex', gap: 12 }}>
					<button className="btn" onClick={saveChanges}>Update Stock</button>
					<button className="btn" onClick={resetToSample} style={{ background: '#6b7280' }}>Reset to Sample</button>
				</div>
			</section>
		</div>
	)
}

