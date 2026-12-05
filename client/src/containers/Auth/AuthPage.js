import { useState } from 'react';
import { Link } from 'react-router-dom';

const AUTH_CONFIG = {
	login: {
		title: 'LOGIN',
		subtitle: 'Welcome back to the developer community.',
		submitLabel: 'Login',
		switchPrompt: "Don't have an account?",
		switchLabel: 'Register',
		switchTo: '/register',
	},
	register: {
		title: 'REGISTER',
		subtitle: 'Create your account to join the developer community.',
		submitLabel: 'Register',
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

export default function AuthPage({ mode = 'login' }) {
	const isRegister = mode === 'register';
	const copy = AUTH_CONFIG[isRegister ? 'register' : 'login'];

	const [form, setForm] = useState(INITIAL_FORM);
	const [status, setStatus] = useState(null);

	function handleChange(event) {
		const { name, value } = event.target;
		setForm((prev) => ({ ...prev, [name]: value }));
		if (status) {
			setStatus(null);
		}
	}

	function handleSubmit(event) {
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

		setStatus({
			type: 'info',
			message: isRegister
				? `Registration form validated for ${trimmedEmail}. Connect a backend auth API to save accounts.`
				: `Login form validated for ${trimmedEmail}. Connect a backend auth API to authenticate users.`,
		});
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
						/>
					</div>
				)}

				{status && (
					<div
						role="alert"
						className={`alert mt-3 mb-0 ${
							status.type === 'error' ? 'alert-danger' : 'alert-info'
						}`}
					>
						{status.message}
					</div>
				)}

				<div className="text-center mt-4">
					<button type="submit" className="custom-btn w-100">
						{copy.submitLabel}
					</button>
				</div>

				<p className="text-center mt-4 mb-0" style={{ color: '#a3a3a3' }}>
					{copy.switchPrompt}{' '}
					<Link to={copy.switchTo} className="auth-switch-link">
						{copy.switchLabel}
					</Link>
				</p>
			</form>
		</div>
	);
}
