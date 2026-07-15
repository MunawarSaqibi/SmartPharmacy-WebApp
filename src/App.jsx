import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import AppLayout from './AppLayout'
import { ROUTES } from './utils/Constants'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import Medicines from './components/Medicines'
import MedicineDetail from './components/MedicineDetail'
import Inventory from './components/Inventory'
import Expiry from './components/Expiry'
import Billing from './components/Billing'
import Reports from './components/Reports'
import ErrorBoundary from './components/ErrorBoundary'
import PrintBill from './components/PrintBill'
import AddMedicine from './components/AddMedicine'

export default function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <Routes>
        <Route path={ROUTES.LOGIN} element={<Login />} />
        <Route path={ROUTES.HOME} element={<Navigate to={ROUTES.LOGIN} replace />} />

        <Route path="/" element={<AppLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="medicines" element={<Medicines />} />
          <Route path="medicines/add" element={<AddMedicine />} />
          <Route path="medicines/:id" element={<MedicineDetail />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="expiry" element={<Expiry />} />
          <Route path="billing" element={<Billing />} />
          <Route path={`${ROUTES.PRINT_BILL}/:id`} element={<PrintBill />} />
          <Route path="reports" element={<Reports />} />
        </Route>
      </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  )
}
