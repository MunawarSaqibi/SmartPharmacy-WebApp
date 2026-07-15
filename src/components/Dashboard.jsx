import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ROUTES, STORAGE_KEYS } from '../utils/Constants'
import { medicines as sampleMedicines } from '../utils/sampleData'
import '../../main.css'

const StatCard = ({ title, value, icon, note }) => (
	<div className="stat-card">
		<div className="stat-top">
			<div className="stat-icon">⚕️</div>
			<div className="stat-value">{value}</div>
		</div>
		<div className="stat-title">{title}</div>
		{note && <div className="stat-note">{note}</div>}
	</div>
)

const QuickAction = ({ label, to }) => {
	const content = (
		<div className="quick-action">
			<div className="qa-icon">+</div>
			<div className="qa-label">{label}</div>
		</div>
	)

	if (to) return <Link to={to}>{content}</Link>
	return content
}

export default function Dashboard() {
	const [items, setItems] = useState([])

	useEffect(() => {
		try {
			const raw = localStorage.getItem(STORAGE_KEYS.MEDICINES)
			if (raw) setItems(JSON.parse(raw))
			else setItems(sampleMedicines)
		} catch (e) {
			setItems(sampleMedicines)
		}
	}, [])

	const msPerDay = 24 * 60 * 60 * 1000

	const withInfo = useMemo(() => {
		const today = new Date()
		return items.map((it) => {
			const dt = it.expiry ? new Date(it.expiry) : null
			const daysLeft = dt && !isNaN(dt.getTime()) ? Math.ceil((dt - today) / msPerDay) : null
			const status = daysLeft == null ? 'Unknown' : daysLeft < 0 ? 'Expired' : daysLeft <= 30 ? 'Near Expiry' : 'Safe'
			return { ...it, expiryDate: dt, daysLeft, status }
		})
	}, [items])

	const lowStock = withInfo.filter((it) => {
		const min = typeof it.minStock === 'number' && it.minStock >= 0 ? it.minStock : 10
		return (it.stock || 0) <= min
	})

	const nearExpiry = withInfo.filter((it) => it.daysLeft != null && it.daysLeft >= 0 && it.daysLeft <= 30)

	const expired = withInfo.filter((it) => it.daysLeft != null && it.daysLeft < 0)

	const stats = [
		{ title: 'Total Medicines', value: items.length },
		{ title: 'Low Stock', value: lowStock.length },
		{ title: 'Expired Medicines', value: expired.length },
		{ title: 'Near Expiry', value: nearExpiry.length, note: '(≤ 30 Days)' }
	]

	return (
		<div className="dashboard">
			<header className="dashboard-header">
				<h1>Dashboard</h1>
				<div className="header-actions">Welcome, Admin</div>
			</header>

			<section className="stats-grid">
				{stats.map((s) => (
					<StatCard key={s.title} title={s.title} value={s.value} note={s.note} />
				))}
			</section>

			<section className="quick-nav">
				<h3>Quick Navigation</h3>
				<div className="quick-list">
					<QuickAction label="Add Medicine" to={`${ROUTES.MEDICINES}/add`} />
					<QuickAction label="Stock Update" to={ROUTES.INVENTORY} />
					<QuickAction label="Generate Bill" to={ROUTES.BILLING} />
					<QuickAction label="View Reports" to={ROUTES.REPORTS} />
				</div>
			</section>

			<section className="tables-row">
				<div className="table-card">
					<h4>Low Stock Alert</h4>
					<table>
						<thead>
							<tr><th>Medicine Name</th><th>Stock</th><th>Status</th></tr>
						</thead>
						<tbody>
							{lowStock.map((r) => (
								<tr key={r.id}><td>{r.name}</td><td>{r.stock}</td><td>{r.status}</td></tr>
							))}
						</tbody>
					</table>
				</div>

				<div className="table-card">
					<h4>Expiry Alert (Near)</h4>
					<table>
						<thead>
							<tr><th>Medicine Name</th><th>Expiry Date</th><th>Days Left</th></tr>
						</thead>
						<tbody>
							{nearExpiry.map((r) => (
								<tr key={r.id}><td>{r.name}</td><td>{r.expiryDate ? r.expiryDate.toLocaleDateString() : r.expiry}</td><td>{r.daysLeft}</td></tr>
							))}
						</tbody>
					</table>
				</div>
			</section>
		</div>
	)
}
