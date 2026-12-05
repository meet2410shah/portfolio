import './App.css';

import {
	createBrowserRouter,
	Route,
	createRoutesFromElements,
	RouterProvider,
	Outlet,
	Navigate,
} from 'react-router-dom';

import Home from './containers/Home/Home';
import AuthPage from './containers/Auth/AuthPage';

function AppLayout() {
	return (
		<div className="App">
			<div className="container-fluid _outer_container">
				<div className="container-fluid _container">
					<Outlet />
				</div>
			</div>
		</div>
	);
}

const router = createBrowserRouter(
	createRoutesFromElements(
		<Route element={<AppLayout />}>
			<Route path="/" element={<Home />} />
			<Route path="/login" element={<AuthPage key="login" mode="login" />} />
			<Route
				path="/register"
				element={<AuthPage key="register" mode="register" />}
			/>
			<Route path="*" element={<Navigate to="/" replace />} />
		</Route>
	)
);

function App() {
	return <RouterProvider router={router} />;
}

export default App;
