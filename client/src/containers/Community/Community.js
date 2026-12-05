import { Link } from 'react-router-dom';

export default function Community() {
	return (
		<div
			className="container-fluid horizontal-strip p-5 d-flex flex-column align-items-center"
			id="community"
		>
			<div className="pt-5"></div>
			<div className="hook">
				<div className="circle-cover"></div>
				<div className="circle-half-down"></div>
			</div>
			<div className="pt-5"></div>

			<h1 className="text-center">DEVELOPER COMMUNITY</h1>
			<div className="long-line"></div>
			<div className="short-line"></div>
			<div className="mt-5 text-center" style={{ color: '#66666c' }}>
				Join one of the largest developer community. <br /> Yes!! You are at the right place.
			</div>
			<div className="mt-5 mb-5 content-box" style={{ color: '#bbb' }}>
				<div className="row">
					<div className="col-sm-12 col-md-12 col-lg-1"></div>
					<div className="col-sm-12 col-md-12 col-lg-10">
						<div className="row">
							<div className="col-12 col-lg-6 d-flex justify-content-center">
								<Link to="/login" className="custom-btn">
									Login
								</Link>
							</div>
							<div className="col-12 col-lg-6 d-flex justify-content-center">
								<Link to="/register" className="custom-btn">
									Register
								</Link>
							</div>
						</div>
					</div>
					<div className="col-sm-12 col-md-12 col-lg-1"></div>
				</div>
			</div>
		</div>
	);
}
