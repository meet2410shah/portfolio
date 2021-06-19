import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
		<div className="container_fluid _outer_container">
			<div className="container-fluid _container">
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
							<a href="https://dribbble.com/meet2410shah"><i className="fab fa-dribbble icon"></i></a>
							<i className="fab fa-instagram icon"></i>
							<a href="https://www.linkedin.com/in/meet2410shah/"><i className="fab fa-linkedin-in icon"></i></a>
						</div>
					</div>
					<div className="col-md-5 col-sm-12">
						<nav>
							<ul>
								<li className="nav-item active">
									<a href="#">Services</a>
								</li>
								<li className="nav-item">
									<a href="#">Works</a>
								</li>
								<li className="nav-item">
									<a href="#">Contact</a>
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
				<div
					className="container-fluid horizontal-strip p-5 d-flex flex-column align-items-center"
				>
					<div className="pt-5"></div>
					<div className="hook">
						<div className="circle-cover"></div>
						<div className="circle-half-down"></div>
					</div>
					<div className="pt-5"></div>

					<h1 className="text-center">
						INNOVATIVE SOLUTIONS<br />TO BOOST YOUR CREATIVE PROJECTS
					</h1>
					<div className="long-line"></div>
					<div className="short-line"></div>
					<div className="mt-5 text-center" style={{ color: "#66666c"}}>
						Burke what a load of rubbish young delinquent matie boy a blinding
						shot <br />
						horse play cuppa old wind up bevvy my good sir, bugger all mate that
						<br />
						ummm I'm telling starkers show off show.!
					</div>
					<div className="mt-5 mb-5 content-box" style={{color: "#bbb"}}>
						<div className="row">
							<div className=".no-gutters col-sm-12 col-md-12 col-lg-1"></div>
							<div className=".no-gutters col-sm-12 col-md-12 col-lg-10">
								<div className="row">
									<div className="col-xm-12 col-sm-12 col-md-12 col-lg-4">
										<div className="row">
											<div className="col-2 col-xs-12">
												<div className="icon2">
													<i className="fa fa-mobile"></i>
												</div>
											</div>
											<div className="col-10 col-xs-12">
												<h4>UX/UI Design</h4>
												<p style={{color: "#66666c"}}>
													Hanky panky cracking goal don't get shirty with me
													nice one bits and bobs.
												</p>
											</div>
										</div>
									</div>
									<div className="col-xm-12 col-sm-12 col-md-12 col-lg-4">
										<div className="row">
											<div className="col-2 col-xs-12">
												<div className="icon2">
													<i className="fa fa-tv icon2"></i>
												</div>
											</div>
											<div className="col-10 col-xs-12">
												<h4>Web Design</h4>
												<p style={{color: "#66666c"}}>
													Hanky panky cracking goal don't get shirty with me
													nice one bits and bobs.
												</p>
											</div>
										</div>
									</div>
									<div className="col-xm-12 col-sm-12 col-md-12 col-lg-4">
										<div className="row">
											<div className="col-2 col-xs-12">
												<div className="icon2">
													<i className="fa fa-server"></i>
												</div>
											</div>
											<div className="col-10 col-xs-12">
												<h4>Backend Developer</h4>
												<p style={{color: "#66666c"}}>
													Hanky panky cracking goal don't get shirty with me
													nice one bits and bobs.
												</p>
											</div>
										</div>
									</div>
								</div>
							</div>
							<div className=".no-gutters col-sm-12 col-md-12 col-lg-1"></div>
						</div>
					</div>
				</div>
				<div
					className="container-fluid horizontal-strip d-flex justify-content-center flex-column align-items-center pt-5"
				>
					<div className="hook mt-5">
						<div className="circle-cover"></div>
						<div className="circle-half-down"></div>
					</div>
					<div className="mt-5">
						<p style={{fontWeight: "500"}}>
							Thanks for scrolling. That's all folks.
						</p>
					</div>
					<div className="d-flex">
						<div className="icon-circular">
							<a href="https://www.facebook.com/meet2410Shah"><i className="fab fa-facebook-f"></i></a>
						</div>
						<div className="icon-circular">
							<a href="https://twitter.com/meet2410shah"><i className="fab fa-twitter"></i></a>
						</div>
						<div className="icon-circular">
							<a href="https://www.linkedin.com/in/meet2410shah/"><i className="fab fa-linkedin-in"></i></a>
						</div>
						<div className="icon-circular">
							<a href="https://dribbble.com/meet2410shah"><i className="fab fa-dribbble"></i></a>
						</div>
						<div className="icon-circular">
							<a href="mailto:meet2410shah@gmail.com"><i className="fab fa-google-plus-g"></i></a>
						</div>
					</div>
					<div className="horizontal-line"></div>
					<div className="copyright-footer mb-5">
						Copyright <i className="far fa-copyright"></i> 2020 Meet Shah
					</div>
				</div>
			</div>
		</div>
	</div>
  );
}

export default App;
