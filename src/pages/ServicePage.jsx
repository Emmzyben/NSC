import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";

export default function ServicePage() {
    return (
        <>
            <PageHeader title="Our Services" breadcrumb="Services" />


            {/* Services Start */}
            <div className="container-fluid service py-5">
                <div className="container py-5">
                    <div className="text-center mx-auto pb-5 wow fadeInUp" data-wow-delay="0.1s" style={{ maxWidth: "800px" }}>
                        <h4 className="text-primary">Our Services</h4>
                        <h1 className="display-4">Intelligent Asset Management</h1>
                    </div>
                    <div className="row g-4 justify-content-center text-center">
                        <div className="col-md-6 col-lg-4 col-xl-3 wow fadeInUp" data-wow-delay="0.1s">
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
                        <div className="col-md-6 col-lg-4 col-xl-3 wow fadeInUp" data-wow-delay="0.3s">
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
                        <div className="col-md-6 col-lg-4 col-xl-3 wow fadeInUp" data-wow-delay="0.5s">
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
                        <div className="col-md-6 col-lg-4 col-xl-3 wow fadeInUp" data-wow-delay="0.7s">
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
                        <div className="col-12">
                            <a className="btn btn-primary rounded-pill py-3 px-5 wow fadeInUp" data-wow-delay="0.1s" href="#">Services More</a>
                        </div>
                    </div>
                </div>
            </div>
            {/* Services End */}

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
                            <div className="testimonial-carousel owl-carousel wow fadeInUp" data-wow-delay="0.1s">
                                <div className="testimonial-item bg-white rounded p-4 wow fadeInUp" data-wow-delay="0.3s">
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
                                <div className="testimonial-item bg-white rounded p-4 wow fadeInUp" data-wow-delay="0.5s">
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
                                <div className="testimonial-item bg-white rounded p-4 wow fadeInUp" data-wow-delay="0.7s">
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
