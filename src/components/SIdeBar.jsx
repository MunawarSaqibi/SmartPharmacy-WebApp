// Sidebar.jsx
import {
  FaHome,
  FaPills,
  FaBoxes,
  FaCalendarAlt,
  FaFileInvoiceDollar,
  FaChartBar,
  FaCog,
  FaSignOutAlt,
  FaPlus
} from 'react-icons/fa'
import { NavLink } from 'react-router-dom'
import { ROUTES, LOGO_URL } from '../utils/Constants'

const Sidebar = ({ open, onClose }) => {
  const NavItem = ({ to, icon, children }) => (
    <NavLink to={to} className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')} onClick={() => onClose?.()}>
      {icon}
      <span>{children}</span>
    </NavLink>
  )

  return (
  <aside className={"sidebar" + (open ? ' visible' : '')}>

      <div className="sidebar-logo">
        <div className="logo-icon">
          <img src={LOGO_URL} alt="logo" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 6 }} />
        </div>

        <div className="logo-text">
          <h2>Smart Pharmacy</h2>
          <p>Inventory Monitoring System</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        <NavItem to={ROUTES.DASHBOARD} icon={<FaHome />}>Dashboard</NavItem>
        <NavItem to={ROUTES.MEDICINES} icon={<FaPills />}>Medicines</NavItem>
        <NavItem to={ROUTES.INVENTORY} icon={<FaBoxes />}>Inventory</NavItem>
        <NavItem to={ROUTES.EXPIRY} icon={<FaCalendarAlt />}>Expiry</NavItem>
        <NavItem to={ROUTES.BILLING} icon={<FaFileInvoiceDollar />}>Billing</NavItem>
        <NavItem to={ROUTES.REPORTS} icon={<FaChartBar />}>Reports</NavItem>
      </nav>

      <div className="sidebar-bottom">
        <NavItem to="/settings" icon={<FaCog />}>Settings</NavItem>
        <NavItem to="/logout" icon={<FaSignOutAlt />}>Logout</NavItem>
      </div>

    </aside>
  )
}

export default Sidebar