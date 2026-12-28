import { useState } from "react";
import PageHeader from "../components/PageHeader";

export default function ContactPage() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        e.target.reset();
    };
    return (
        <>
            <PageHeader title="Contact Us" breadcrumb="Contact" />


            {/* Contact Start */}
            <div className="container-fluid contact bg-light py-5">
                <div className="container py-5">
                    <div className="row g-5">
                        <div className="col-lg-6 wow fadeInLeft" data-wow-delay="0.1s">
                            <div className="contact-item">
                                <div className="pb-5">
                                    <h4 className="text-primary">Contact Us</h4>
                                    <h1 className="display-4 mb-4">Get In Touch With Us</h1>
                                    <p className="mb-0">The contact form is currently inactive. Get a functional and working contact
                                        form with Ajax & PHP in a few minutes. Just copy and paste the files, add a little code
                                        and you're done. <a className="text-primary fw-bold"
                                            href="https://htmlcodex.com/contact-form">Download Now</a>.</p>
                                </div>
                                <div className="d-flex align-items-center mb-4">
                                    <div className="bg-primary btn-lg-square rounded-circle p-4"><i
                                        className="fa fa-home text-white"></i></div>
                                    <div className="ms-4">
                                        <h4>Addresses</h4>
                                        <p className="mb-0">New York, USA</p>
                                    </div>
                                </div>

                                <div className="d-flex align-items-center mb-4">
                                    <div className="bg-primary btn-lg-square rounded-circle p-2"><i
                                        className="fa fa-envelope-open text-white"></i></div>
                                    <div className="ms-4">
                                        <h4>Email</h4>
                                        <p className="mb-0">support@nse-platform.com</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 wow fadeInRight" data-wow-delay="0.3s">
                            {submitted && (
                                <div className="alert alert-success mb-4">
                                    Thank you! Your message has been sent. We will get back to you shortly.
                                </div>
                            )}
                            <form onSubmit={handleSubmit}>
                                <div className="row g-3">
                                    <div className="col-lg-12 col-xl-6">
                                        <div className="form-floating">
                                            <input type="text" className="form-control" id="name" placeholder="Your Name" />
                                            <label htmlFor="name">Your Name</label>
                                        </div>
                                    </div>
                                    <div className="col-lg-12 col-xl-6">
                                        <div className="form-floating">
                                            <input type="email" className="form-control" id="email" placeholder="Your Email" />
                                            <label htmlFor="email">Your Email</label>
                                        </div>
                                    </div>
                                    <div className="col-lg-12 ">
                                        <div className="form-floating">
                                            <input type="phone" className="form-control" id="phone" placeholder="Phone" />
                                            <label htmlFor="phone">Your Phone</label>
                                        </div>
                                    </div>

                                    <div className="col-12">
                                        <div className="form-floating">
                                            <input type="text" className="form-control" id="subject" placeholder="Subject" />
                                            <label htmlFor="subject">Subject</label>
                                        </div>
                                    </div>
                                    <div className="col-12">
                                        <div className="form-floating">
                                            <textarea className="form-control" placeholder="Leave a message here" id="message"
                                                style={{ height: "160px" }}></textarea>
                                            <label htmlFor="message">Message</label>
                                        </div>
                                    </div>
                                    <div className="col-12">
                                        <button className="btn btn-primary w-100 py-3">Send Message</button>
                                    </div>
                                </div>
                            </form>
                        </div>

                    </div>
                </div>
            </div>
            {/* Contact End */}


        </>
    );
}
