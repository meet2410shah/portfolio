export default function Contact() {
    return (
    <div className="container-fluid horizontal-strip p-5 d-flex flex-column align-items-center" id="contact">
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
                                    <h4>+91 99 9999 9999</h4>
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
    </div>);
}