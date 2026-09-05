import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LOGO_URL, ROUTES } from '../utils/Constants'
import '../../main.css'

const AUTH_USER = { username: 'Admin', password: 'admin123' }
const USER_KEY = 'sp_user'

export default function Login({ onLogin }) {
	const [username, setUsername] = useState('')
	const [password, setPassword] = useState('')
	const [remember, setRemember] = useState(false)
	const [error, setError] = useState('')
	const navigate = useNavigate()

	useEffect(() => {
		const raw = localStorage.getItem(USER_KEY)
		if (raw) {
			navigate(ROUTES.DASHBOARD, { replace: true })
		}
	}, [navigate])

	function handleSubmit(e) {
		e.preventDefault()
		setError('')
		if (!username.trim() || !password) {
			setError('Please enter username and password')
			return
		}

		if (username === AUTH_USER.username && password === AUTH_USER.password) {
			const user = { username }
			try {
				localStorage.setItem(USER_KEY, JSON.stringify(user))
			} catch (e) {}
			if (onLogin) onLogin(user)
			navigate(ROUTES.DASHBOARD)
			return
		}

		setError('Invalid username or password')
	}

	return (
		<div className="login-page">
			<div className="login-panel">
				<aside className="brand">
					<div className="pill">
						<img className="login-logo" src={LOGO_URL} alt="Logo Web site" />
					</div>
					<h1>SMART PHARMACY</h1>
					<p className="subtitle">INVENTORY MONITORING SYSTEM</p>
				</aside>

				<main className="card">
					<h2>Login</h2>
					<form onSubmit={handleSubmit} className="login-form">
						{error && <div className="form-error">{error}</div>}
						<label className="field">
							<span>Username</span>
							<input
								type="text"
								value={username}
								onChange={(e) => setUsername(e.target.value)}
								placeholder="Username"
								autoComplete="username"
							/>
						</label>

						<label className="field">
							<span>Password</span>
							<input
								type="password"
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								placeholder="Password"
								autoComplete="current-password"
							/>
						</label>

						<label className="remember">
							<input
								type="checkbox"
								checked={remember}
								onChange={(e) => setRemember(e.target.checked)}
							/>
							<span>Remember Me</span>
						</label>

						<button className="btn primary" type="submit">Login</button>
						<div className="forgot">Forgot Password?</div>
					</form>
				</main>
			</div>
		</div>
	)
}
