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
							<a href="https://www.instagram.com/meet2410shah/"><i className="fab fa-instagram icon"></i></a>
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
									<a href="#work">Works</a>
								</li>
								<li className="nav-item">
									<a href="#contact">Contact</a>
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
					id = "work"
				>
					<div className="pt-5"></div>
					<div className="hook">
						<div className="circle-cover"></div>
						<div className="circle-half-down"></div>
					</div>
					<div className="pt-5"></div>

					<h1 className="text-center">
						INNOVATIVE SOLUTIONS<br />TO BOOST YOUR BUSSINESS
					</h1>
					<div className="long-line"></div>
					<div className="short-line"></div>
					<div className="mt-5 text-center" style={{ color: "#66666c"}}>
						The world is on the fingertip and it's time to be digital. <br />
						I'll bring you the best technical solution to enhance your business. 
						Sit on your chair comfortably and put all worries to me. 
						<br />
						It's time to build it.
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
													Let's keep the power with you to make user click where you want.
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
													Don't let your customer go away just because of poor design.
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
													The worst thing we can do with the user is to keep them waiting.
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
					className="container-fluid horizontal-strip p-5 d-flex flex-column align-items-center"
					id="contact"
				>
					<div className="pt-5"></div>
					<div className="hook">
						<div className="circle-cover"></div>
						<div className="circle-half-down"></div>
					</div>
					<div className="pt-5"></div>

					<h1 className="text-center">
						CONTACT INFORMATION
					</h1>
					<div className="long-line"></div>
					<div className="short-line"></div>
					<div className="mt-5 text-center" style={{ color: "#66666c"}}>
						You are only one step away from your dream to see your business growing. <br />
						Dial the number or put a mail to see the magic of technology driven solutions.
						It's never too late if it's now.
					</div>
					<div className="mt-5 mb-5 content-box" style={{color: "#bbb"}}>
						<div className="row">
							<div className=".no-gutters col-sm-12 col-md-12 col-lg-1"></div>
							<div className=".no-gutters col-sm-12 col-md-12 col-lg-10">
								<div className="row">
									<div className="col-xm-12 col-sm-12 col-md-12 col-lg-6">
										<div className="row">
											<div className="col-2 col-xs-12">
												<div className="icon2" style={{transform: "rotate(90deg)"}}>
													<i className="fa fa-phone"></i>
												</div>
											</div>
											<div className="col-10 col-xs-12">
												<h4>+91 91 7385 7172</h4>
												<p style={{color: "#66666c"}}>
													Don't wait for your compititors<br/> to call me first.
												</p>
											</div>
										</div>
									</div>
									<div className="col-xm-12 col-sm-12 col-md-12 col-lg-6">
										<div className="row">
											<div className="col-2 col-xs-12">
												<div className="icon2">
													<i className="fa fa-envelope"></i>
												</div>
											</div>
											<div className="col-10 col-xs-12">
												<h4>meet2410shah@gmail.com</h4>
												<p style={{color: "#66666c"}}>
													Type out a few words to see your dream comes true.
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
						Copyright <i className="far fa-copyright"></i> 2021 Meet Shah
					</div>
				</div>
			</div>
		</div>
	</div>
  );
}

export default App;
