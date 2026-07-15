import React from 'react'
import { Link } from 'react-router-dom'
import { medicines } from '../utils/sampleData'
import { ROUTES } from '../utils/Constants'

export default function Medicines() {
	return (
		<div>
			<h2>Medicines</h2>
			<div className="med-table">
				<table>
					<thead>
						<tr><th>ID</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr>
					</thead>
					<tbody>
						{medicines.map(m => (
							<tr key={m.id}>
								<td>{m.id}</td>
								<td>{m.name}</td>
								<td>{m.category}</td>
								<td>{m.price.toFixed(2)}</td>
								<td>{m.stock}</td>
								<td><Link to={`${ROUTES.MEDICINES}/${m.id}`}>View</Link></td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	)
}
