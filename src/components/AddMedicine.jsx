import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { medicines as sampleMedicines } from '../utils/sampleData'
import { STORAGE_KEYS, ROUTES } from '../utils/Constants'

function generateId(list = []) {
  // find highest numeric suffix in existing ids like M001
  const nums = list
    .map((m) => (typeof m.id === 'string' ? m.id.replace(/^\D+/g, '') : ''))
    .map((s) => parseInt(s || '0', 10))
    .filter((n) => Number.isFinite(n))
  const max = nums.length ? Math.max(...nums) : 0
  const next = max + 1
  return `M${String(next).padStart(3, '0')}`
}

export default function AddMedicine() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', category: '', price: '', stock: '', batch: '', supplier: '', expiry: '', company: '', barcode: '', minStock: '' })
  const [message, setMessage] = useState('')

  useEffect(() => {
    // nothing for now
  }, [])

  function onChange(e) {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.name.trim()) {
      setMessage('Please enter medicine name')
      return
    }

    try {
      const raw = localStorage.getItem(STORAGE_KEYS.MEDICINES)
      const list = raw ? JSON.parse(raw) : sampleMedicines.slice()
      const id = generateId(list)
      const newMed = {
        id,
        name: form.name,
        category: form.category || 'General',
        price: Number(form.price) || 0,
        stock: Number(form.stock) || 0,
        batch: form.batch || '',
        supplier: form.supplier || '',
        expiry: form.expiry || '',
        company: form.company || '',
        barcode: form.barcode || '',
        minStock: Number(form.minStock) || 0,
        lastUpdated: new Date().toLocaleString()
      }

      const updated = [newMed, ...list]
      localStorage.setItem(STORAGE_KEYS.MEDICINES, JSON.stringify(updated))
      setMessage('Medicine added')

      // short delay then navigate to medicines list
      setTimeout(() => navigate(ROUTES.MEDICINES), 900)
    } catch (err) {
      console.error(err)
      setMessage('Failed to add medicine')
    }
  }

  return (
    <div>
      <h2>Add Medicine</h2>
      <form onSubmit={handleSubmit} style={{ maxWidth: 680, display: 'grid', gap: 10 }}>
        {message && <div className="form-error">{message}</div>}
        <label>
          Name
          <input name="name" value={form.name} onChange={onChange} />
        </label>

        <label>
          Category
          <input name="category" value={form.category} onChange={onChange} />
        </label>

        <label>
          Price
          <input name="price" type="number" step="0.01" value={form.price} onChange={onChange} />
        </label>

        <label>
          Stock
          <input name="stock" type="number" value={form.stock} onChange={onChange} />
        </label>

        <label>
          Batch
          <input name="batch" value={form.batch} onChange={onChange} />
        </label>

        <label>
          Supplier
          <input name="supplier" value={form.supplier} onChange={onChange} />
        </label>

        <label>
          Expiry (YYYY-MM-DD)
          <input name="expiry" value={form.expiry} onChange={onChange} placeholder="2026-12-31" />
        </label>

        <label>
          Company
          <input name="company" value={form.company} onChange={onChange} />
        </label>

        <label>
          Barcode
          <input name="barcode" value={form.barcode} onChange={onChange} />
        </label>

        <label>
          Min Stock
          <input name="minStock" type="number" value={form.minStock} onChange={onChange} />
        </label>

        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn primary" type="submit">Add Medicine</button>
          <button className="btn" type="button" onClick={() => navigate(ROUTES.MEDICINES)}>Cancel</button>
        </div>
      </form>
    </div>
  )
}
