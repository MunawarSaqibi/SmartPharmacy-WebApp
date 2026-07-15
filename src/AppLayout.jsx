import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './components/SIdeBar'
import Header from './components/Header'

const AppLayout = () => {
    return (
        <div className="app-root">
            <Sidebar />
            <div className="app-main">
                <Header />
                <main className="app-content">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}

export default AppLayout