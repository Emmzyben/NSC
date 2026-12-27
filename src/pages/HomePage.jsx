import { Link } from "react-router-dom";
export default function HomePage() {
    return (
        <>




            {/* Carousel Start */}
            <div className="header-carousel owl-carousel">
                <div className="header-carousel-item">
                    <div className="header-carousel-item-img-1">
                        <img src="/img/carousel-1.jpg" className="img-fluid w-100" alt="Image" />
                    </div>
                    <div className="carousel-caption">
                        <div className="carousel-caption-inner text-start p-3">
                            <h1 className="display-1 text-capitalize text-white mb-4 fadeInUp animate__animated" data-animation="fadeInUp" data-delay="1.3s" style={{ animationDelay: "1.3s" }}>Build Lasting Financial Growth With Discipline.</h1>
                            <p className="mb-5 fs-5 fadeInUp animate__animated" data-animation="fadeInUp" data-delay="1.5s" style={{ animationDelay: "1.5s" }}>A trusted financial platform designed to help you grow your capital through structured strategies, transparent reporting, and consistent returns.
                            </p>
                            <a className="btn btn-primary rounded-pill py-3 px-5 mb-4 me-4 fadeInUp animate__animated" data-animation="fadeInUp" data-delay="1.5s" style={{ animationDelay: "1.7s" }} href="#">Apply Now</a>
                            <a className="btn btn-dark rounded-pill py-3 px-5 mb-4 fadeInUp animate__animated" data-animation="fadeInUp" data-delay="1.5s" style={{ animationDelay: "1.7s" }} href="#">Get Started</a>
                        </div>
                    </div>
                </div>
                <div className="header-carousel-item mx-auto">
                    <div className="header-carousel-item-img-2">
                        <img src="/img/carousel-2.jpg" className="img-fluid w-100" alt="Image" />
                    </div>
                    <div className="carousel-caption">
                        <div className="carousel-caption-inner text-center p-3">
                            <h1 className="display-1 text-capitalize text-white mb-4">Smart Wealth Building Made Simple &amp; Transparent.</h1>
                            <p className="mb-5 fs-5">Choose from our Silver, Gold, or Diamond tiers and let our experienced team put your capital to work with clarity and purpose.
                            </p>
                            <a className="btn btn-primary rounded-pill py-3 px-5 mb-4 me-4" href="#">Apply Now</a>
                            <a className="btn btn-dark rounded-pill py-3 px-5 mb-4" href="#">Get Started</a>
                        </div>
                    </div>
                </div>
                <div className="header-carousel-item">
                    <div className="header-carousel-item-img-3">
                        <img src="/img/carousel-3.jpg" className="img-fluid w-100" alt="Image" />
                    </div>
                    <div className="carousel-caption">
                        <div className="carousel-caption-inner text-end p-3">
                            <h1 className="display-1 text-capitalize text-white mb-4">Your Trusted Partner in Long-Term Financial Growth.</h1>
                            <p className="mb-5 fs-5">Grow effortlessly with institutional-grade security, real-time performance tracking, and dedicated portfolio stewardship.
                            </p>
                            <a className="btn btn-primary rounded-pill py-3 px-5 mb-4 me-4" href="#">Apply Now</a>
                            <a className="btn btn-dark rounded-pill py-3 px-5 mb-4" href="#">Get Started</a>
                        </div>
                    </div>
                </div>
            </div>
            {/* Carousel End */}


            {/* About Start */}
            <div className="container-fluid about bg-light py-5">
                <div className="container py-5">
                    <div className="row g-5 align-items-center">
                        <div className="col-lg-6 col-xl-5 wow fadeInLeft" data-wow-delay="0.1s">
                            <div className="about-img">
                                <img src="/img/about-3.png" className="img-fluid w-100 rounded-top bg-white" alt="Image" />
                                <img src="/img/about-2.jpg" className="img-fluid w-100 rounded-bottom" alt="Image" />
                            </div>
                        </div>
                        <div className="col-lg-6 col-xl-7 wow fadeInRight" data-wow-delay="0.3s">
                            <h4 className="text-primary">About Us</h4>
                            <h1 className="display-5 mb-4">A Modern Platform for Disciplined Financial Growth.</h1>
                            <p className="text ps-4 mb-4">NSE (Neural Stocks and EV/Shares) helps individuals and organizations put their money to work wisely. With a focus on capital preservation, disciplined risk management, and steady returns, we make long-term wealth building accessible, transparent, and secure.
                            </p>
                            <div className="row g-4 justify-content-between mb-5">
                                <div className="col-lg-6 col-xl-5">
                                    <p className="text-dark"><i className="fas fa-check-circle text-primary me-1"></i> Strategy & Consulting</p>
                                    <p className="text-dark mb-0"><i className="fas fa-check-circle text-primary me-1"></i> Business Process</p>
                                </div>
                                <div className="col-lg-6 col-xl-7">
                                    <p className="text-dark"><i className="fas fa-check-circle text-primary me-1"></i> Marketing Rules</p>
                                    <p className="text-dark mb-0"><i className="fas fa-check-circle text-primary me-1"></i> Partnerships</p>
                                </div>
                            </div>
                            <div className="row g-4 justify-content-between mb-5">
                                <div className="col-xl-5"><a href="#" className="btn btn-primary rounded-pill py-3 px-5">Discover More</a></div>
                                <div className="col-xl-7 mb-5">
                                    <div className="about-customer d-flex position-relative">
                                        <img src="/img/customer-img-1.jpg" className="img-fluid btn-xl-square position-absolute" style={{ left: "0", top: "0" }} alt="Image" />
                                        <img src="/img/customer-img-2.jpg" className="img-fluid btn-xl-square position-absolute" style={{ left: "45px", top: "0" }} alt="Image" />
                                        <img src="/img/customer-img-3.jpg" className="img-fluid btn-xl-square position-absolute" style={{ left: "90px", top: "0" }} alt="Image" />
                                        <img src="/img/customer-img-1.jpg" className="img-fluid btn-xl-square position-absolute" style={{ left: "135px", top: "0" }} alt="Image" />
                                        <div className="position-absolute text-dark" style={{ left: "220px", top: "10px" }}>
                                            <p className="mb-0">5m+ Trusted</p>
                                            <p className="mb-0">Global Customers</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="row g-4 text-center align-items-center justify-content-center">
                                <div className="col-sm-4">
                                    <div className="bg-primary rounded p-4">
                                        <div className="d-flex align-items-center justify-content-center">
                                            <span className="counter-value fs-1 fw-bold text-dark" data-toggle="counter-up">18</span>
                                            <h4 className="text-dark fs-1 mb-0" style={{ fontWeight: "600", fontSize: "25px" }}>k+</h4>
                                        </div>
                                        <div className="w-100 d-flex align-items-center justify-content-center">
                                            <p className="text-white mb-0">Active Members</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-sm-4">
                                    <div className="bg-dark rounded p-4">
                                        <div className="d-flex align-items-center justify-content-center">
                                            <span className="counter-value fs-1 fw-bold text-white" data-toggle="counter-up">14</span>
                                            <h4 className="text-white fs-1 mb-0" style={{ fontWeight: "600", fontSize: "25px" }}>+</h4>
                                        </div>
                                        <div className="w-100 d-flex align-items-center justify-content-center">
                                            <p className="mb-0">Years Experience</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-sm-4">
                                    <div className="bg-primary rounded p-4">
                                        <div className="d-flex align-items-center justify-content-center">
                                            <span className="counter-value fs-1 fw-bold text-dark" data-toggle="counter-up">80</span>
                                            <h4 className="text-dark fs-1 mb-0" style={{ fontWeight: "600", fontSize: "25px" }}>+</h4>
                                        </div>
                                        <div className="w-100 d-flex align-items-center justify-content-center">
                                            <p className="text-white mb-0">Global Coverage</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* About End */}


            {/* Services Start */}
            <div className="container-fluid service py-5">
                <div className="container py-5">
                    <div className="text-center mx-auto pb-5" data-wow-delay="0.1s" style={{ maxWidth: "800px" }}>
                        <h4 className="text-primary">Our Services</h4>
                        <h1 className="display-4">Intelligent Asset Management</h1>
                    </div>
                    <div className="row g-4 justify-content-center text-center">
                        <div className="col-md-6 col-lg-4 col-xl-3" data-wow-delay="0.1s">
                            <div className="service-item bg-light rounded">
                                <div className="service-img">
                                    <img src="/img/service-1.jpg" className="img-fluid w-100 rounded-top" alt="" />
                                </div>
                                <div className="service-content text-center p-4">
                                    <div className="service-content-inner">
                                        <a href="#" className="h4 mb-4 d-inline-flex text-start"><i className="fas fa-donate fa-2x me-2"></i> SpaceX Shares</a>
                                        <p className="mb-4">Gain exposure to SpaceX private equity and aerospace innovation, structured for long-term capital appreciation.</p>
                                        <Link className="btn btn-light rounded-pill py-2 px-4" to="/service/spacex-shares">Read More</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-4 col-xl-3" data-wow-delay="0.3s">
                            <div className="service-item bg-light rounded">
                                <div className="service-img">
                                    <img src="/img/service-2.jpg" className="img-fluid w-100 rounded-top" alt="" />
                                </div>
                                <div className="service-content text-center p-4">
                                    <div className="service-content-inner">
                                        <a href="#" className="h4 mb-4 d-inline-flex text-start"><i className="fas fa-donate fa-2x me-2"></i> Global Stocks</a>
                                        <p className="mb-4">Invest in top-performing blue-chip and high-growth equities across US and international markets.</p>
                                        <Link className="btn btn-light rounded-pill py-2 px-4" to="/service/global-stocks">Read More</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-4 col-xl-3" data-wow-delay="0.5s">
                            <div className="service-item bg-light rounded">
                                <div className="service-img">
                                    <img src="/img/service-4.jpg" className="img-fluid w-100 rounded-top" alt="" />
                                </div>
                                <div className="service-content text-center p-4">
                                    <div className="service-content-inner">
                                        <a href="#" className="h4 mb-4 d-inline-flex text-start"><i className="fas fa-donate fa-2x me-2"></i> Cryptocurrency</a>
                                        <p className="mb-4">Capture digital-asset growth through Bitcoin, Ethereum, and vetted cryptocurrencies with institutional custody.</p>
                                        <Link className="btn btn-light rounded-pill py-2 px-4" to="/service/cryptocurrency">Read More</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-4 col-xl-3" data-wow-delay="0.7s">
                            <div className="service-item bg-light rounded">
                                <div className="service-img">
                                    <img src="/img/service-3.jpg" className="img-fluid w-100 rounded-top" alt="" />
                                </div>
                                <div className="service-content text-center p-4">
                                    <div className="service-content-inner">
                                        <a href="#" className="h4 mb-4 d-inline-flex text-start"><i className="fas fa-donate fa-2x me-2"></i> Managed ROI Portfolios</a>
                                        <p className="mb-4">Let our analysts diversify your capital across multiple asset classes for steady, risk-managed returns.</p>
                                        <Link className="btn btn-light rounded-pill py-2 px-4" to="/service/managed-portfolios">Read More</Link>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            {/* Services End */}


            {/* Pricing Start */}
            <div className="container-fluid py-5">
                <div className="container py-5">
                    <div className="text-center mx-auto pb-5" style={{ maxWidth: "800px" }}>
                        <h4 className="text-primary">Investment Packages</h4>
                        <h1 className="display-4">Choose Your Investment Package</h1>
                    </div>
                    <div className="row g-4 justify-content-center">
                        <div className="col-md-6 col-lg-4">
                            <div className="bg-light rounded p-5 h-100 d-flex flex-column">
                                <div className="border-bottom pb-4 mb-4">
                                    <h4 className="text-primary mb-1">Silver</h4>
                                    <h1 className="display-5 mb-0">5%</h1>
                                    <small className="text-uppercase text-muted fw-bold">Daily Interest</small>
                                </div>
                                <div className="mb-4 flex-grow-1">
                                    <p className="mb-2 d-flex justify-content-between"><span>Minimum Amount</span><strong>USD 1,000</strong></p>
                                    <p className="mb-2 d-flex justify-content-between"><span>Interval Type</span><strong>Partial</strong></p>
                                    <p className="mb-2 d-flex justify-content-between"><span>Get Interest Every</span><strong>1 Day</strong></p>
                                    <p className="mb-0 d-flex justify-content-between"><span>Duration</span><strong>1 Month</strong></p>
                                </div>
                                <a href="#" className="btn btn-primary rounded-pill py-3 px-5 mt-auto">Get Started</a>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-4">
                            <div className="bg-dark text-white rounded p-5 h-100 d-flex flex-column position-relative">
                                <span className="badge bg-primary rounded-pill position-absolute top-0 end-0 m-3 px-3 py-2">Most Popular</span>
                                <div className="border-bottom border-secondary pb-4 mb-4">
                                    <h4 className="text-primary mb-1">Gold</h4>
                                    <h1 className="display-5 text-white mb-0">15%</h1>
                                    <small className="text-uppercase text-light fw-bold">Daily Interest</small>
                                </div>
                                <div className="mb-4 flex-grow-1">
                                    <p className="mb-2 d-flex justify-content-between"><span>Minimum Amount</span><strong>USD 10,000</strong></p>
                                    <p className="mb-2 d-flex justify-content-between"><span>Interval Type</span><strong>Fixed</strong></p>
                                    <p className="mb-2 d-flex justify-content-between"><span>Get Interest Every</span><strong>1 Day</strong></p>
                                    <p className="mb-0 d-flex justify-content-between"><span>Duration</span><strong>1 Month</strong></p>
                                </div>
                                <a href="#" className="btn btn-primary rounded-pill py-3 px-5 mt-auto">Get Started</a>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-4">
                            <div className="bg-light rounded p-5 h-100 d-flex flex-column">
                                <div className="border-bottom pb-4 mb-4">
                                    <h4 className="text-primary mb-1">Diamond</h4>
                                    <h1 className="display-5 mb-0">25%</h1>
                                    <small className="text-uppercase text-muted fw-bold">Daily Interest</small>
                                </div>
                                <div className="mb-4 flex-grow-1">
                                    <p className="mb-2 d-flex justify-content-between"><span>Minimum Amount</span><strong>USD 25,000</strong></p>
                                    <p className="mb-2 d-flex justify-content-between"><span>Interval Type</span><strong>Fixed</strong></p>
                                    <p className="mb-2 d-flex justify-content-between"><span>Get Interest Every</span><strong>1 Day</strong></p>
                                    <p className="mb-0 d-flex justify-content-between"><span>Duration</span><strong>1 Month</strong></p>
                                </div>
                                <a href="#" className="btn btn-primary rounded-pill py-3 px-5 mt-auto">Get Started</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Pricing End */}





            {/* Testimonial Start */}
            <div className="container-fluid testimonial bg-light py-5">
                <div className="container py-5">
                    <div className="row g-4 align-items-center">
                        <div className="col-xl-4 wow fadeInLeft" data-wow-delay="0.1s">
                            <div className="h-100 rounded">
                                <h4 className="text-primary">Our Feedbacks </h4>
                                <h1 className="display-4 mb-4">Clients are Talking</h1>
                                <p className="mb-4">Hear from members who trust our disciplined approach to building steady, long-term financial growth.</p>
                                <a className="btn btn-primary rounded-pill text-white py-3 px-5" href="#">Get Started <i className="fas fa-arrow-right ms-2"></i></a>
                            </div>
                        </div>
                        <div className="col-xl-8">
                            <div className="testimonial-carousel owl-carousel" data-wow-delay="0.1s">
                                <div className="testimonial-item bg-white rounded p-4" data-wow-delay="0.3s">
                                    <div className="d-flex">
                                        <div><i className="fas fa-quote-left fa-3x text-dark me-3"></i></div>
                                        <p className="mt-4">The transparency, disciplined strategy, and consistent daily returns have made a real difference for my financial goals.</p>
                                    </div>
                                    <div className="d-flex justify-content-end">
                                        <div className="my-auto text-end">
                                            <h5>Daniel Carter</h5>
                                            <p className="mb-0">Business Owner</p>
                                        </div>
                                        <div className="bg-white rounded-circle ms-3">
                                            <img src="/img/testimonial-1.jpg" className="rounded-circle p-2" style={{ width: "80px", height: "80px", border: "1px solid", borderColor: "var(--bs-primary)" }} alt="" />
                                        </div>
                                    </div>
                                </div>
                                <div className="testimonial-item bg-white rounded p-4" data-wow-delay="0.5s">
                                    <div className="d-flex">
                                        <div><i className="fas fa-quote-left fa-3x text-dark me-3"></i></div>
                                        <p className="mt-4">Moving to the Gold tier gave me clear reporting and a dedicated advisor. Everything is straightforward and reliable.</p>
                                    </div>
                                    <div className="d-flex justify-content-end">
                                        <div className="my-auto text-end">
                                            <h5>Sophia Martinez</h5>
                                            <p className="mb-0">Tech Entrepreneur</p>
                                        </div>
                                        <div className="bg-white rounded-circle ms-3">
                                            <img src="/img/testimonial-2.jpg" className="rounded-circle p-2" style={{ width: "80px", height: "80px", border: "1px solid", borderColor: "var(--bs-primary)" }} alt="" />
                                        </div>
                                    </div>
                                </div>
                                <div className="testimonial-item bg-white rounded p-4" data-wow-delay="0.7s">
                                    <div className="d-flex">
                                        <div><i className="fas fa-quote-left fa-3x text-dark me-3"></i></div>
                                        <p className="mt-4">I appreciate the structured approach to wealth building—no guesswork, just steady growth and responsive support.</p>
                                    </div>
                                    <div className="d-flex justify-content-end">
                                        <div className="my-auto text-end">
                                            <h5>Michael Chen</h5>
                                            <p className="mb-0">Private Wealth Member</p>
                                        </div>
                                        <div className="bg-white rounded-circle ms-3">
                                            <img src="/img/testimonial-3.jpg" className="rounded-circle p-2" style={{ width: "80px", height: "80px", border: "1px solid", borderColor: "var(--bs-primary)" }} alt="" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Testimonial End */}


            {/* FAQ Start */}
            <div className="container-fluid faq py-5">
                <div className="container py-5">
                    <div className="row g-5 align-items-center">
                        <div className="col-lg-6 wow fadeInLeft" data-wow-delay="0.1s">
                            <div className="pb-5">
                                <h4 className="text-primary">FAQs</h4>
                                <h1 className="display-4">Get the Answers to Common Questions</h1>
                            </div>
                            <div className="accordion bg-light rounded p-4" id="accordionExample">
                                <div className="accordion-item border-0 mb-4">
                                    <h2 className="accordion-header" id="headingOne">
                                        <button className="accordion-button text-dark fs-5 fw-bold rounded-top" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseTOne">
                                            How do I get started on the platform?
                                        </button>
                                    </h2>
                                    <div id="collapseOne" className="accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#accordionExample">
                                        <div className="accordion-body my-2">
                                            <h5>Clear, transparent answers for every member.</h5>
                                            <p>Create your account in minutes, select your preferred growth tier (Silver, Gold, or Diamond), and fund your balance. Once active, your capital is allocated according to your chosen strategy with real-time tracking.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="accordion-item border-0 mb-4">
                                    <h2 className="accordion-header" id="headingTwo">
                                        <button className="accordion-button collapsed text-dark fs-5 fw-bold rounded-top" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                                            What is the difference between the Silver, Gold, and Diamond tiers?
                                        </button>
                                    </h2>
                                    <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
                                        <div className="accordion-body my-2">
                                            <h5>Clear, transparent answers for every member.</h5>
                                            <p>Silver starts at USD 1,000 with 5% daily interest and partial intervals. Gold (our most popular tier) starts at USD 10,000 with 15% daily interest and fixed intervals. Diamond starts at USD 25,000 with 25% daily interest and dedicated private account stewardship.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="accordion-item border-0 mb-4">
                                    <h2 className="accordion-header" id="headingThree">
                                        <button className="accordion-button collapsed text-dark fs-5 fw-bold rounded-top" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                                            How and when can I withdraw my returns?
                                        </button>
                                    </h2>
                                    <div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#accordionExample">
                                        <div className="accordion-body my-2">
                                            <h5>Clear, transparent answers for every member.</h5>
                                            <p>Returns are credited every 1 day over the 1-month duration. You can request a withdrawal directly from your dashboard, with priority processing for Gold and Diamond members.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="accordion-item border-0 mb-0">
                                    <h2 className="accordion-header" id="headingFour">
                                        <button className="accordion-button collapsed text-dark fs-5 fw-bold rounded-top" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">
                                            Is my capital and personal data secure?
                                        </button>
                                    </h2>
                                    <div id="collapseFour" className="accordion-collapse collapse" aria-labelledby="headingFour" data-bs-parent="#accordionExample">
                                        <div className="accordion-body my-2">
                                            <h5>Clear, transparent answers for every member.</h5>
                                            <p>Yes. We use bank-grade encryption, strict access controls, and disciplined risk management practices to protect both your personal data and your capital at all times.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 wow fadeInRight" data-wow-delay="0.3s">
                            <div className="faq-img RotateMoveRight rounded">
                                <img src="/img/faq-img.jpg" className="img-fluid rounded w-100" alt="Image" />
                                <a className="faq-btn btn btn-primary rounded-pill text-white py-3 px-5" href="#">Get Started <i className="fas fa-arrow-right ms-2"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* FAQ End */}


        </>
    );
}
