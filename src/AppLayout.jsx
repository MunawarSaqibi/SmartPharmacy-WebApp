import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './components/SIdeBar'
import Header from './components/Header'

const AppLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false)

    return (
        <div className="app-root">
            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            <div className={"sidebar-backdrop" + (sidebarOpen ? ' visible' : '')} onClick={() => setSidebarOpen(false)} />
            <div className="app-main">
                <Header open={sidebarOpen} onToggle={() => setSidebarOpen((open) => !open)} />
                <main className="app-content">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}

export default AppLayout