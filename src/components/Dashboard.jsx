import React from 'react'
import '../../main.css'

const StatCard = ({ title, value, icon, note }) => (
	<div className="stat-card">
		<div className="stat-top">
			<div className="stat-icon">{icon}</div>
			<div className="stat-value">{value}</div>
		</div>
		<div className="stat-title">{title}</div>
		{note && <div className="stat-note">{note}</div>}
	</div>
)

const QuickAction = ({ label }) => (
	<div className="quick-action">
		<div className="qa-icon">+</div>
		<div className="qa-label">{label}</div>
	</div>
)

export default function Dashboard() {
	const stats = [
		{ title: 'Total Medicines', value: 250 },
		{ title: 'Low Stock', value: 18 },
		{ title: 'Expired Medicines', value: 7 },
		{ title: 'Near Expiry', value: 15, note: '(≤ 30 Days)' }
	]

	const lowStock = [
		{ name: 'Paracetamol 500mg', stock: 2, status: 'Low' },
		{ name: 'Amoxicillin 250mg', stock: 3, status: 'Low' },
		{ name: 'Ceftrioxone 1gm', stock: 1, status: 'Low' }
	]

	const nearExpiry = [
		{ name: 'Azithromycin 500mg', expiry: '25-06-2024', daysLeft: 9 },
		{ name: 'Doxycycline 100mg', expiry: '30-06-2024', daysLeft: 15 },
		{ name: 'Ranitidine 150mg', expiry: '05-07-2024', daysLeft: 25 }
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
					<QuickAction label="Add Medicine" />
					<QuickAction label="Stock Update" />
					<QuickAction label="Generate Bill" />
					<QuickAction label="View Reports" />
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
								<tr key={r.name}><td>{r.name}</td><td>{r.stock}</td><td>{r.status}</td></tr>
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
								<tr key={r.name}><td>{r.name}</td><td>{r.expiry}</td><td>{r.daysLeft}</td></tr>
							))}
						</tbody>
					</table>
				</div>
			</section>
		</div>
	)
}
