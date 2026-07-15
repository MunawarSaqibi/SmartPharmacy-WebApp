import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { ROUTES } from '../utils/Constants'
import { medicines } from '../utils/sampleData'

export default function MedicineDetail() {
  const { id } = useParams()
  const med = medicines.find(m => m.id === id)

  if (!med) return (
    <div>
      <h3>Medicine not found</h3>
      <Link to={ROUTES.MEDICINES}>Back to list</Link>
    </div>
  )

  return (
    <div className="medicine-detail">
      <h2>{med.name} — {med.id}</h2>
      <ul>
        <li><strong>Category:</strong> {med.category}</li>
        <li><strong>Price:</strong> {med.price.toFixed(2)}</li>
        <li><strong>Stock:</strong> {med.stock}</li>
        <li><strong>Batch:</strong> {med.batch}</li>
        <li><strong>Expiry:</strong> {med.expiry}</li>
      </ul>
      <Link to={ROUTES.MEDICINES} className="btn">Back</Link>
    </div>
  )
}
