import React from 'react'
import { useParams } from 'react-router-dom'
import { STORAGE_KEYS, PHARMACY, LOGO_URL } from '../utils/Constants'

function formatDate(iso) {
  try { return new Date(iso).toLocaleString() } catch { return iso }
}

export default function PrintBill() {
  const { id } = useParams()
  const raw = localStorage.getItem(STORAGE_KEYS.REPORTS)
  const arr = raw ? JSON.parse(raw) : []
  const report = arr.find((r) => r.id === id)

  if (!report) return <div style={{ padding: 20 }}>Bill not found</div>

  return (
    <div style={{ maxWidth: 720, margin: '20px auto', background: '#fff', padding: 20, borderRadius: 6 }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <div>
          <h2 style={{ margin: 0 }}>{PHARMACY.name}</h2>
          <div style={{ fontSize: 13, color: '#555' }}>{PHARMACY.address}</div>
          <div style={{ fontSize: 13, color: '#555' }}>{PHARMACY.phone} • {PHARMACY.gst}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <img src={LOGO_URL} alt="logo" style={{ width: 120 }} />
        </div>
      </header>

      <div style={{ marginBottom: 8 }}>
        <strong>Bill No:</strong> {report.id} &nbsp; • &nbsp; <strong>Date:</strong> {formatDate(report.generatedAt)}
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid #ddd' }}>
            <th style={{ textAlign: 'left', padding: 8 }}>Medicine</th>
            <th style={{ textAlign: 'right', padding: 8 }}>Qty</th>
            <th style={{ textAlign: 'right', padding: 8 }}>Price</th>
            <th style={{ textAlign: 'right', padding: 8 }}>Total</th>
            <th style={{ textAlign: 'right', padding: 8 }}>Expiry</th>
          </tr>
        </thead>
        <tbody>
          {report.items.map((it) => (
            <tr key={it.id}>
              <td style={{ padding: 8 }}>{it.name}</td>
              <td style={{ padding: 8, textAlign: 'right' }}>{it.qty}</td>
              <td style={{ padding: 8, textAlign: 'right' }}>₹ {it.price.toFixed(2)}</td>
              <td style={{ padding: 8, textAlign: 'right' }}>₹ {(it.price * it.qty).toFixed(2)}</td>
              <td style={{ padding: 8, textAlign: 'right' }}>{it.expiry ?? '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 12 }}>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontWeight: 700 }}>Total: ₹ {report.total.toFixed(2)}</div>
        </div>
      </div>

      <div style={{ marginTop: 18, display: 'flex', gap: 8 }}>
        <button className="btn" onClick={() => window.print()}>Print</button>
      </div>
    </div>
  )
}
