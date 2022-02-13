export default function Footer() {
    return (
    <div className="container-fluid horizontal-strip d-flex justify-content-center flex-column align-items-center pt-5">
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
    </div>);
}