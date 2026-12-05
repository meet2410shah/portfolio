import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const AUTH_CONFIG = {
	login: {
		title: 'LOGIN',
		subtitle: 'Welcome back to the developer community.',
		submitLabel: 'Login',
		endpoint: '/api/auth/login',
		switchPrompt: "Don't have an account?",
		switchLabel: 'Register',
		switchTo: '/register',
	},
	register: {
		title: 'REGISTER',
		subtitle: 'Create your account to join the developer community.',
		submitLabel: 'Register',
		endpoint: '/api/auth/register',
		switchPrompt: 'Already have an account?',
		switchLabel: 'Login',
		switchTo: '/login',
	},
};

const INITIAL_FORM = {
	name: '',
	email: '',
	password: '',
	confirmPassword: '',
};

async function postJson(url, body) {
	const response = await fetch(url, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		credentials: 'include',
		body: JSON.stringify(body),
	});
	const contentType = response.headers.get('content-type') || '';
	if (!contentType.includes('application/json')) {
		throw new Error(
			'Auth API is unavailable here. Run the Express server locally with MONGODB_URI configured.'
		);
	}
	const data = await response.json();
	if (!response.ok) {
		throw new Error(data.error || 'Request failed.');
	}
	return data;
}

export default function AuthPage({ mode = 'login' }) {
	const isRegister = mode === 'register';
	const copy = AUTH_CONFIG[isRegister ? 'register' : 'login'];

	const [form, setForm] = useState(INITIAL_FORM);
	const [status, setStatus] = useState(null);
	const [submitting, setSubmitting] = useState(false);
	const [currentUser, setCurrentUser] = useState(null);

	useEffect(() => {
		let cancelled = false;
		fetch('/api/auth/me', { credentials: 'include' })
			.then(async (res) => {
				if (!res.ok) return null;
				const contentType = res.headers.get('content-type') || '';
				if (!contentType.includes('application/json')) return null;
				return res.json();
			})
			.then((data) => {
				if (!cancelled && data && data.user) {
					setCurrentUser(data.user);
				}
			})
			.catch(() => {});
		return () => {
			cancelled = true;
		};
	}, []);

	function handleChange(event) {
		const { name, value } = event.target;
		setForm((prev) => ({ ...prev, [name]: value }));
		if (status) {
			setStatus(null);
		}
	}

	async function handleSubmit(event) {
		event.preventDefault();
		const trimmedEmail = form.email.trim();
		const trimmedName = form.name.trim();

		if (isRegister && !trimmedName) {
			setStatus({ type: 'error', message: 'Please enter your full name.' });
			return;
		}
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
			setStatus({ type: 'error', message: 'Please enter a valid email address.' });
			return;
		}
		if (form.password.length < 6) {
			setStatus({
				type: 'error',
				message: 'Password must be at least 6 characters long.',
			});
			return;
		}
		if (isRegister && form.password !== form.confirmPassword) {
			setStatus({ type: 'error', message: 'Passwords do not match.' });
			return;
		}

		setSubmitting(true);
		setStatus(null);
		try {
			const payload = isRegister
				? { name: trimmedName, email: trimmedEmail, password: form.password }
				: { email: trimmedEmail, password: form.password };
			const data = await postJson(copy.endpoint, payload);
			setCurrentUser(data.user);
			setForm(INITIAL_FORM);
			setStatus({
				type: 'success',
				message: isRegister
					? `Account created! Signed in as ${data.user.email}.`
					: `Signed in as ${data.user.email}.`,
			});
		} catch (err) {
			setStatus({ type: 'error', message: err.message });
		} finally {
			setSubmitting(false);
		}
	}

	async function handleLogout() {
		try {
			await postJson('/api/auth/logout', {});
		} catch {
			// Clear local view state even if server is unreachable.
		}
		setCurrentUser(null);
		setStatus({ type: 'info', message: 'You have signed out.' });
	}

	return (
		<div className="auth-page p-4 p-md-5 d-flex flex-column align-items-center">
			<div className="w-100 d-flex justify-content-between align-items-center mb-4">
				<Link to="/" className="auth-back-link">
					<i className="fas fa-arrow-left mr-2"></i>Back to Portfolio
				</Link>
			</div>

			<div className="hook">
				<div className="circle-cover"></div>
				<div className="circle-half-down"></div>
			</div>

			<h1 className="text-center mt-4">{copy.title}</h1>
			<div className="long-line"></div>
			<div className="short-line"></div>

			<p className="mt-4 text-center" style={{ color: '#a3a3a3' }}>
				{copy.subtitle}
			</p>

			{currentUser ? (
				<div className="auth-card mt-4 text-center">
					<h4>Welcome, {currentUser.name}</h4>
					<p className="mb-4" style={{ color: '#a3a3a3' }}>
						Signed in as {currentUser.email}
					</p>
					{status && (
						<div role="alert" className="alert alert-success mb-4">
							{status.message}
						</div>
					)}
					<button
						type="button"
						className="custom-btn w-100"
						onClick={handleLogout}
					>
						Sign Out
					</button>
				</div>
			) : (
				<form className="auth-card mt-4" onSubmit={handleSubmit} noValidate>
					{isRegister && (
						<div className="form-group">
							<label htmlFor="auth-name">Full Name</label>
							<input
								id="auth-name"
								name="name"
								type="text"
								className="form-control auth-input"
								placeholder="Meet Shah"
								value={form.name}
								onChange={handleChange}
								autoComplete="name"
								disabled={submitting}
							/>
						</div>
					)}

					<div className="form-group">
						<label htmlFor="auth-email">Email Address</label>
						<input
							id="auth-email"
							name="email"
							type="email"
							className="form-control auth-input"
							placeholder="you@example.com"
							value={form.email}
							onChange={handleChange}
							autoComplete="email"
							disabled={submitting}
						/>
					</div>

					<div className="form-group">
						<label htmlFor="auth-password">Password</label>
						<input
							id="auth-password"
							name="password"
							type="password"
							className="form-control auth-input"
							placeholder="At least 6 characters"
							value={form.password}
							onChange={handleChange}
							autoComplete={isRegister ? 'new-password' : 'current-password'}
							disabled={submitting}
						/>
					</div>

					{isRegister && (
						<div className="form-group">
							<label htmlFor="auth-confirm-password">Confirm Password</label>
							<input
								id="auth-confirm-password"
								name="confirmPassword"
								type="password"
								className="form-control auth-input"
								placeholder="Re-enter your password"
								value={form.confirmPassword}
								onChange={handleChange}
								autoComplete="new-password"
								disabled={submitting}
							/>
						</div>
					)}

					{status && (
						<div
							role="alert"
							className={`alert mt-3 mb-0 ${
								status.type === 'error'
									? 'alert-danger'
									: status.type === 'success'
										? 'alert-success'
										: 'alert-info'
							}`}
						>
							{status.message}
						</div>
					)}

					<div className="text-center mt-4">
						<button
							type="submit"
							className="custom-btn w-100"
							disabled={submitting}
						>
							{submitting ? 'Please wait...' : copy.submitLabel}
						</button>
					</div>

					<p className="text-center mt-4 mb-0" style={{ color: '#a3a3a3' }}>
						{copy.switchPrompt}{' '}
						<Link to={copy.switchTo} className="auth-switch-link">
							{copy.switchLabel}
						</Link>
					</p>
				</form>
			)}
		</div>
	);
}
