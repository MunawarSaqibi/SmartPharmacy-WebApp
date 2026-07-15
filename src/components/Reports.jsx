import React, { useEffect, useState } from 'react'
import { STORAGE_KEYS, ROUTES } from '../utils/Constants'
import { useNavigate } from 'react-router-dom'
import { medicines as sampleMedicines } from '../utils/sampleData'

export default function Reports() {
	const [reports, setReports] = useState([])

	useEffect(() => {
		const raw = localStorage.getItem(STORAGE_KEYS.REPORTS)
		setReports(raw ? JSON.parse(raw) : [])
	}, [])

	function generateInventoryReport() {
		const raw = localStorage.getItem(STORAGE_KEYS.MEDICINES)
		const data = raw ? JSON.parse(raw) : sampleMedicines
		const report = { id: `R-${Date.now()}`, type: 'Inventory Report', generatedAt: new Date().toISOString(), data }
		saveReport(report)
	}

	function generateExpiryReport() {
		const raw = localStorage.getItem(STORAGE_KEYS.MEDICINES)
		const data = raw ? JSON.parse(raw) : sampleMedicines
		const report = { id: `R-${Date.now()}`, type: 'Expiry Report', generatedAt: new Date().toISOString(), data }
		saveReport(report)
	}

	function generateStockReport() {
		const raw = localStorage.getItem(STORAGE_KEYS.MEDICINES)
		const data = raw ? JSON.parse(raw) : sampleMedicines
		const report = { id: `R-${Date.now()}`, type: 'Stock Report', generatedAt: new Date().toISOString(), data }
		saveReport(report)
	}

	function saveReport(report) {
		const raw = localStorage.getItem(STORAGE_KEYS.REPORTS)
		const arr = raw ? JSON.parse(raw) : []
		arr.unshift(report)
		localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(arr))
		setReports(arr)
	}

	function downloadReport(r) {
		const blob = new Blob([JSON.stringify(r, null, 2)], { type: 'application/json' })
		const url = URL.createObjectURL(blob)
		const a = document.createElement('a')
		a.href = url
		a.download = `${r.type.replace(/\s+/g, '_')}_${r.id}.json`
		a.click()
		URL.revokeObjectURL(url)
	}

	const navigate = useNavigate()

	function viewReport(r) {
		if (r.type === 'Bill') {
			navigate(`${ROUTES.PRINT_BILL}/${r.id}`)
			return
		}
		alert('View not available for this report type — download instead')
	}

	return (
		<div>
			<h2>Reports</h2>

			<div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
				<button className="btn" onClick={generateInventoryReport}>Inventory Report</button>
				<button className="btn" onClick={generateStockReport}>Stock Report</button>
				<button className="btn" onClick={generateExpiryReport}>Expiry Report</button>
			</div>

			<div className="table-card">
				<h4>Recent Reports</h4>
				<table>
					<thead>
						<tr><th>Report Name</th><th>Generated On</th><th>Type</th><th>Action</th></tr>
					</thead>
					<tbody>
						{reports.map((r) => (
							<tr key={r.id}>
								<td>{r.type}</td>
								<td>{new Date(r.generatedAt).toLocaleString()}</td>
								<td>{r.type.split(' ')[0]}</td>
								<td style={{ display: 'flex', gap: 8 }}>
									{r.type === 'Bill' && <button className="btn" onClick={() => viewReport(r)}>View</button>}
									<button className="btn" onClick={() => downloadReport(r)}>Download</button>
								</td>
							</tr>
						))}
						{reports.length === 0 && (
							<tr><td colSpan={4}>No reports generated yet.</td></tr>
						)}
					</tbody>
				</table>
			</div>
		</div>
	)
}
