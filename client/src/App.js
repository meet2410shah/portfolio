import './App.css';

import {
	createBrowserRouter,
	Route,
	createRoutesFromElements,
	RouterProvider,
} from 'react-router-dom';

import Home from './containers/Home/Home';

const router = createBrowserRouter(
	createRoutesFromElements(
		<Route>
			<Route
				path="/"
				element={
					<div className="App">
						<div className="container_fluid _outer_container">
							<div className="container-fluid _container">
								<Home />
							</div>
						</div>
					</div>
				}
			/>
			<Route path="/login" element={<h1>Login Page</h1>} />
		</Route>
	)
);

function App() {
	return <RouterProvider router={router} />;
}

export default App;
