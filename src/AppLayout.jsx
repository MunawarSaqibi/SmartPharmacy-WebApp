import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './components/SIdeBar'
import Header from './components/Header'

const AppLayout = () => {
    const [collapsed, setCollapsed] = useState(false)

    return (
        <div className="app-root">
            <Sidebar collapsed={collapsed} />
            <div className="app-main">
                <Header collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
                <main className="app-content">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}

export default AppLayout