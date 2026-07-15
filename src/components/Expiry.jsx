import React, { useEffect, useMemo, useState } from 'react'
import { medicines as sampleMedicines } from '../utils/sampleData'
import { STORAGE_KEYS } from '../utils/Constants'

const msPerDay = 24 * 60 * 60 * 1000

function parseDate(d) {
	if (!d) return null
	const dt = new Date(d)
	return isNaN(dt.getTime()) ? null : dt
}

export default function Expiry() {
	const [items, setItems] = useState([])
	const [tab, setTab] = useState('near')

	useEffect(() => {
		try {
			const raw = localStorage.getItem(STORAGE_KEYS.MEDICINES)
			if (raw) setItems(JSON.parse(raw))
			else setItems(sampleMedicines)
		} catch (e) {
			setItems(sampleMedicines)
		}
	}, [])

	const withInfo = useMemo(() => {
		const today = new Date()
		return items.map((it) => {
			const dt = parseDate(it.expiry)
			const daysLeft = dt ? Math.ceil((dt - today) / msPerDay) : null
			const status = dt ? (daysLeft < 0 ? 'Expired' : daysLeft <= 30 ? 'Near Expiry' : 'Safe') : 'Unknown'
			return { ...it, expiryDate: dt, daysLeft, status }
		})
	}, [items])

	const filtered = withInfo.filter((it) => {
		if (tab === 'near') return it.status === 'Near Expiry'
		if (tab === 'expired') return it.status === 'Expired'
		return true
	})

	function saveReport() {
		const report = {
			id: `R-${Date.now()}`,
			type: 'Expiry Snapshot',
			generatedAt: new Date().toISOString(),
			data: filtered
		}
		const raw = localStorage.getItem(STORAGE_KEYS.REPORTS)
		const arr = raw ? JSON.parse(raw) : []
		arr.unshift(report)
		localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(arr))
		alert('Expiry report saved')
	}

	return (
		<div>
			<header className="page-header"><h2>Expiry Management</h2></header>

			<div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
				<button className={tab === 'near' ? 'btn primary' : 'btn'} onClick={() => setTab('near')}>Near Expiry</button>
				<button className={tab === 'expired' ? 'btn primary' : 'btn'} onClick={() => setTab('expired')}>Expired</button>
				<button className={tab === 'all' ? 'btn primary' : 'btn'} onClick={() => setTab('all')}>All</button>
				<div style={{ marginLeft: 'auto' }}>
					<button className="btn" onClick={saveReport}>Save Report</button>
				</div>
			</div>

			<div className="table-card">
				<table>
					<thead>
						<tr>
							<th>Medicine Name</th>
							<th>Batch No.</th>
							<th>Expiry Date</th>
							<th>Days Left</th>
							<th>Status</th>
						</tr>
					</thead>
					<tbody>
						{filtered.map((r) => (
							<tr key={r.id}>
								<td>{r.name}</td>
								<td>{r.batch ?? '-'}</td>
								<td>{r.expiryDate ? r.expiryDate.toLocaleDateString() : '-'}</td>
								<td>{r.daysLeft == null ? '-' : r.daysLeft}</td>
								<td>{r.status}</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	)
}
