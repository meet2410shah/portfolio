import Services from '../Services/Services';
import Contact from '../Contact/Contact';
import Community from '../Community/Community';
import Footer from '../Footer/Footer';
import React from 'react';
import { Link } from 'react-router-dom';

function scrollToSection(event, sectionId) {
	event.preventDefault();
	const el = document.getElementById(sectionId);
	if (el) {
		el.scrollIntoView({ behavior: 'smooth' });
	}
}

export default function Home() {
	return (
		<React.Fragment>
			<div className="row">
				<div className="box-intro col-md-7 col-sm-12">
					<div className="hook">
						<div className="circle-cover"></div>
						<div className="circle-half-down"></div>
					</div>
					<div className="intro-title">
						Meet
						<br />
						Shah.
					</div>
					<div className="line"></div>
					<div className="social">
						<a href="https://dribbble.com/meet2410shah">
							<i className="fab fa-dribbble icon"></i>
						</a>
						<a href="https://www.instagram.com/meet2410shah/">
							<i className="fab fa-instagram icon"></i>
						</a>
						<a href="https://www.linkedin.com/in/meet2410shah/">
							<i className="fab fa-linkedin-in icon"></i>
						</a>
					</div>
				</div>
				<div className="col-md-5 col-sm-12">
					<nav>
						<ul>
							<li className="nav-item active">
								<Link to="/">Services</Link>
							</li>
							<li className="nav-item">
								<a href="#work" onClick={(e) => scrollToSection(e, 'work')}>
									Works
								</a>
							</li>
							<li className="nav-item">
								<a
									href="#contact"
									onClick={(e) => scrollToSection(e, 'contact')}
								>
									Contact
								</a>
							</li>
						</ul>
					</nav>
					<div className="intro-description-title">- Introduction</div>
					<div className="intro">
						Product Designer and
						<br />
						Developer, based in
						<br />
						Ahmedabad.
					</div>
				</div>
			</div>
			<Services />
			<Contact />
			<Community />
			<Footer />
		</React.Fragment>
	);
}
