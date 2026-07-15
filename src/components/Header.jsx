import React from 'react'

export default function Header({ collapsed, onToggle }) {
	return (
		<header className="app-header">
			<div className="menu-toggle" onClick={onToggle} style={{ cursor: 'pointer' }}>{collapsed ? '☰' : '☰'}</div>
			<div className="header-title">Smart Pharmacy</div>
			<div className="header-right">Admin ▾</div>
		</header>
	)
}
