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

	function generateTodaysSalesReport() {
		const raw = localStorage.getItem(STORAGE_KEYS.REPORTS)
		const arr = raw ? JSON.parse(raw) : []
		const today = new Date().toDateString()
		const todaysBills = arr.filter(r => r.type === 'Bill' && new Date(r.generatedAt).toDateString() === today)
		const totalSales = todaysBills.reduce((s, r) => s + (r.finalTotal || r.total || 0), 0)
		const totalBills = todaysBills.length
		const report = {
			id: `R-${Date.now()}`,
			type: "Today's Sales",
			generatedAt: new Date().toISOString(),
			summary: { totalBills, totalSales, bills: todaysBills }
		}
		saveReport(report)
		alert(`Today's sales saved: ${totalBills} bills, ₹ ${totalSales.toFixed(2)}`)
	}

	function downloadReport(r) {
		function toCSV(rows) {
			if (!rows || rows.length === 0) return ''
			const keys = Array.from(rows.reduce((s, r) => { Object.keys(r).forEach(k => s.add(k)); return s }, new Set()))
			const lines = [keys.join(',')]
			for (const r of rows) {
				const vals = keys.map(k => {
					let v = r[k]
					if (v === null || v === undefined) return ''
					if (typeof v === 'object') v = JSON.stringify(v)
					return '"' + String(v).replace(/"/g, '""') + '"'
				})
				lines.push(vals.join(','))
			}
			return lines.join('\n')
		}

		let csv = ''
		if (r.type === 'Bill') {
			// export bill items as rows with totals
			const rows = []
			if (r.items && r.items.length) {
				for (const it of r.items) {
					rows.push({ BillID: r.id, Date: r.generatedAt, Item: it.name, Qty: it.qty, Price: it.price, LineTotal: (it.price||0)*(it.qty||0) })
				}
				rows.push({ BillID: r.id, Date: r.generatedAt, Item: 'TOTAL', Qty: '', Price: '', LineTotal: r.finalTotal || r.total })
			}
			csv = toCSV(rows)
		} else if (r.summary && r.summary.bills) {
			// today's sales: export bills
			const rows = r.summary.bills.map(b => ({ BillID: b.id || '', Date: b.generatedAt || '', Total: b.total || '', Discount: b.discount || '', Final: b.finalTotal || b.final || '' }))
			rows.unshift({ Report: r.type, GeneratedAt: r.generatedAt, TotalBills: r.summary.totalBills, TotalSales: r.summary.totalSales })
			csv = toCSV(rows)
		} else if (Array.isArray(r.data)) {
			// data is an array of objects (inventory/expiry/stock)
			csv = toCSV(r.data)
		} else {
			// fallback: stringify the report and put in single column
			csv = 'Report\n"' + JSON.stringify(r).replace(/"/g, '""') + '"'
		}

		const bom = '\uFEFF'
		const blob = new Blob([bom + csv], { type: 'text/csv;charset=utf-8;' })
		const url = URL.createObjectURL(blob)
		const a = document.createElement('a')
		a.href = url
		a.download = `${r.type.replace(/\s+/g, '_')}_${r.id}.csv`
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
				<button className="btn" onClick={generateTodaysSalesReport}>Today's Sales</button>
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
