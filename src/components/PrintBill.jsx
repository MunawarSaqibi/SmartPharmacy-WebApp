import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { STORAGE_KEYS, PHARMACY, LOGO_URL, DEFAULT_SETTINGS } from '../utils/Constants'

function formatDate(iso) {
  try { return new Date(iso).toLocaleString() } catch { return iso }
}

function buildPlainTextReport(report) {
  let out = `Bill No: ${report.id}\nDate: ${formatDate(report.generatedAt)}\n\nItems:\n`
  if (report.customerName) out += `Customer: ${report.customerName}\n`
  if (report.customerPhone) out += `Phone: ${report.customerPhone}\n`
  out += `\nItems:\n`
  report.items.forEach((it) => {
    out += `${it.name} x ${it.qty} @ ${it.price.toFixed(2)} = ${(it.price * it.qty).toFixed(2)}\n`
  })
  out += `\nTotal: ₹ ${report.total.toFixed(2)}\n`
  if (report.discount) out += `Discount: ${report.discount}%\n`
  if (report.finalTotal) out += `Final Amount: ₹ ${report.finalTotal.toFixed(2)}\n`
  out += `\nThank you for your purchase!\n${PHARMACY.name}`
  return out
}

export default function PrintBill() {
  const { id } = useParams()
  const raw = localStorage.getItem(STORAGE_KEYS.REPORTS)
  const arr = raw ? JSON.parse(raw) : []
  const report = arr.find((r) => r.id === id)
  const [recipient, setRecipient] = useState('')
  const [pharmacyEmail, setPharmacyEmail] = useState(DEFAULT_SETTINGS.pharmacyEmail)

  useEffect(() => {
    try {
      const rawS = localStorage.getItem(STORAGE_KEYS.SETTINGS)
      if (rawS) {
        const s = JSON.parse(rawS)
        if (s.pharmacyEmail) setPharmacyEmail(s.pharmacyEmail)
      }
    } catch (e) {}
  }, [])

  if (!report) return <div style={{ padding: 20 }}>Bill not found</div>

  function downloadPdf() {
    // best-effort: open print dialog to allow saving as PDF
    window.print()
  }

  function sendEmail() {
    // Compose email body with bill text and thank you note.
    const to = recipient || ''
    const subject = `Your Bill ${report.id} from ${PHARMACY.name}`
    const body = buildPlainTextReport(report)
    // Note: attaching a PDF programmatically requires a server or user action. We open the mail client with body prefilled.
    const mailto = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailto
  }

  return (
    <div style={{ maxWidth: 720, margin: '20px auto' }}>
      {/* printable area */}
      <div id="print-area" style={{ background: '#fff', padding: 20, borderRadius: 6 }}>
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

        {(report.customerName || report.customerPhone) && (
          <div style={{ marginBottom: 12, padding: 12, background: '#f9fafb', borderRadius: 6 }}>
            {report.customerName && <div><strong>Customer:</strong> {report.customerName}</div>}
            {report.customerPhone && <div><strong>Phone:</strong> {report.customerPhone}</div>}
          </div>
        )}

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
            <div style={{ fontWeight: 700 }}>Subtotal: ₹ {report.total.toFixed(2)}</div>
            {report.discount != null && <div>Discount: {report.discount}%</div>}
            {report.finalTotal != null && <div style={{ fontSize: 18, fontWeight: 800, marginTop: 6 }}>Amount Due: ₹ {report.finalTotal.toFixed(2)}</div>}
          </div>
        </div>
      </div>

      {/* controls (not printed) */}
      <div style={{ marginTop: 18 }}>
        <div style={{ marginBottom: 8 }}>Send bill to customer email:</div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <input placeholder="customer@example.com" value={recipient} onChange={(e) => setRecipient(e.target.value)} style={{ flex: 1, padding: 8 }} />
          <button className="btn" onClick={downloadPdf}>Download PDF</button>
          <button className="btn primary" onClick={sendEmail}>Send by Email</button>
        </div>
        <div style={{ marginTop: 12, color: '#6b7280' }}>Note: The app pre-fills the email body with the bill and a thank you note. To attach a PDF, use the "Download PDF" button then attach the saved file in your mail client.</div>
      </div>
    </div>
  )
}
