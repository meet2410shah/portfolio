import './App.css';

import Home from './containers/Home/Home';
import Services from './containers/Services/Services';
import Contact from './containers/Contact/Contact';
import Footer from './containers/Footer/Footer';

function App() {
  return (
    <div className="App">
		<div className="container_fluid _outer_container">
			<div className="container-fluid _container">
				<Home />
				<Services />
				<Contact />
				<Footer />
			</div>
		</div>
	</div>
  );
}

export default App;
