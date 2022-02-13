export default function Home() {
    return (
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
    </div>);
}