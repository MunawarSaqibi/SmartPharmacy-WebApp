import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { medicines as sampleMedicines } from '../utils/sampleData'
import { ROUTES, STORAGE_KEYS } from '../utils/Constants'

export default function Medicines() {
	const [list, setList] = useState([])
	const [query, setQuery] = useState('')

	useEffect(() => {
		try {
			const raw = localStorage.getItem(STORAGE_KEYS.MEDICINES)
			if (raw) setList(JSON.parse(raw))
			else setList(sampleMedicines)
		} catch (e) {
			setList(sampleMedicines)
		}
		function onStorage(e) {
			if (e.key === STORAGE_KEYS.MEDICINES) {
				try { setList(JSON.parse(e.newValue)) } catch { }
			}
		}
		window.addEventListener('storage', onStorage)
		return () => window.removeEventListener('storage', onStorage)
	}, [])

	const filtered = list.filter((m) => m.name.toLowerCase().includes(query.toLowerCase()) || (m.barcode || '').includes(query))

	return (
		<div>
			<header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
				<h2>Medicines</h2>
				<div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
					<input placeholder="Search by name or barcode..." value={query} onChange={(e) => setQuery(e.target.value)} />
					<Link to={`${ROUTES.MEDICINES}/add`} className="btn">Add Medicine</Link>
				</div>
			</header>

			<div className="med-table">
				<table>
					<thead>
						<tr>
							<th>ID</th>
							<th>Name</th>
							<th>Category</th>
							<th>Price</th>
							<th>Stock</th>
							<th>Actions</th>
						</tr>
					</thead>
					<tbody>
						{filtered.map((m) => (
							<tr key={m.id}>
								<td>{m.id}</td>
								<td>{m.name}</td>
								<td>{m.category}</td>
								<td>{(m.price || 0).toFixed(2)}</td>
								<td>{m.stock}</td>
								<td>
									<Link to={`${ROUTES.MEDICINES}/${m.id}`}>View</Link>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	)
}
