import PageHeader from "../components/PageHeader";

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About Us" breadcrumb="About" />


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
                    <p className="text ps-4 mb-4">White Park Capitals helps individuals and organizations put their money to work wisely. With a focus on capital preservation, disciplined risk management, and steady returns, we make long-term wealth building accessible, transparent, and secure.
                    </p>
                    <div className="row g-4 justify-content-between mb-5">
                        <div className="col-lg-6 col-xl-5">
                            <p className="text-dark"><i className="fas fa-check-circle text-primary me-1"></i> Strategy &
                                Consulting</p>
                            <p className="text-dark mb-0"><i className="fas fa-check-circle text-primary me-1"></i> Business
                                Process</p>
                        </div>
                        <div className="col-lg-6 col-xl-7">
                            <p className="text-dark"><i className="fas fa-check-circle text-primary me-1"></i> Marketing Rules
                            </p>
                            <p className="text-dark mb-0"><i className="fas fa-check-circle text-primary me-1"></i> Partnerships
                            </p>
                        </div>
                    </div>
                    <div className="row g-4 justify-content-between mb-5">
                        <div className="col-xl-5"><a href="#" className="btn btn-primary rounded-pill py-3 px-5">Discover
                                More</a></div>
                        <div className="col-xl-7 mb-5">
                            <div className="about-customer d-flex position-relative">
                                <img src="/img/customer-img-1.jpg" className="img-fluid btn-xl-square position-absolute"
                                    style={{ left: "0", top: "0" }} alt="Image" />
                                <img src="/img/customer-img-2.jpg" className="img-fluid btn-xl-square position-absolute"
                                    style={{ left: "45px", top: "0" }} alt="Image" />
                                <img src="/img/customer-img-3.jpg" className="img-fluid btn-xl-square position-absolute"
                                    style={{ left: "90px", top: "0" }} alt="Image" />
                                <img src="/img/customer-img-1.jpg" className="img-fluid btn-xl-square position-absolute"
                                    style={{ left: "135px", top: "0" }} alt="Image" />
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
                                    <span className="counter-value fs-1 fw-bold text-dark"
                                        data-toggle="counter-up">18</span>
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
                                    <span className="counter-value fs-1 fw-bold text-white"
                                        data-toggle="counter-up">14</span>
                                    <h4 className="text-white fs-1 mb-0" style={{ fontWeight: "600", fontSize: "25px" }}>%</h4>
                                </div>
                                <div className="w-100 d-flex align-items-center justify-content-center">
                                    <p className="mb-0">Years Experience</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-sm-4">
                            <div className="bg-primary rounded p-4">
                                <div className="d-flex align-items-center justify-content-center">
                                    <span className="counter-value fs-1 fw-bold text-dark"
                                        data-toggle="counter-up">80</span>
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
    {/* Our History Start */}
    <div className="container-fluid py-5">
      <div className="container py-5">
        <div className="row g-5">
          <div className="col-lg-12">
            <h4 className="text-primary">Our History</h4>
            <h1 className="display-5 mb-4">A Brief History About Us</h1>
            <p className="mb-3">
              White Park Capitals was founded in 2012 by a group of forward-thinking entrepreneurs who saw the need for accessible, disciplined financial growth opportunities for individuals and growing businesses. They believed that by providing structured wealth-building tools and transparent financial services, they could empower people to build lasting economic stability.
            </p>
            <p className="mb-3">
              In the early days, White Park Capitals focused on helping local entrepreneurs and everyday savers put their capital to work wisely. Demand grew rapidly, leading to expanded operations and a broader suite of financial solutions—from managed portfolios and savings tools to seamless digital transfers.
            </p>
            <p className="mb-3">
              In 2013, White Park Capitals secured backing from a major venture capital firm, enabling us to scale our technology and expand into international markets. By 2015, White Park Capitals had become a trusted global platform serving thousands of members worldwide.
            </p>
            <p className="mb-0">
              Throughout our history, White Park Capitals has remained guided by our commitment to financial discipline, transparency, and empowering our members to grow their capital with confidence.
            </p>
          </div>
        </div>

        <div className="row g-4 mt-4">
          <div className="col-md-6">
            <div className="bg-light rounded p-4 h-100">
              <h4 className="text-primary mb-3"><i className="fas fa-bullseye me-2"></i>Our Mission</h4>
              <p className="mb-0">
                The goal of White Park Capitals is to provide our members with a unique, safe, and secure platform for financial growth and fintech transactions. We use cutting-edge infrastructure designed to make managing and growing your capital simple and convenient.
              </p>
            </div>
          </div>
          <div className="col-md-6">
            <div className="bg-light rounded p-4 h-100">
              <h4 className="text-primary mb-3"><i className="fas fa-eye me-2"></i>Our Vision</h4>
              <p className="mb-0">
                We continually expand our technical capabilities and financial expertise using the latest fintech innovations. White Park Capitals envisions extending our reach to members across every region, country, and continent.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* Our History End */}

    {/* What We Offer Start */}
    <div className="container-fluid bg-light py-5">
      <div className="container py-5">
        <div className="text-center mx-auto pb-5" style={{ maxWidth: "800px" }}>
          <h4 className="text-primary">Platform Advantages</h4>
          <h1 className="display-4">What We Offer</h1>
        </div>
        <div className="row g-4">
          <div className="col-md-6 col-lg-4">
            <div className="bg-white rounded p-4 h-100">
              <i className="fas fa-credit-card fa-2x text-primary mb-3"></i>
              <h5 className="mb-2">Multiple Payment Options</h5>
              <p className="mb-0">We support multiple payment methods: Visa, MasterCard, bank transfer, cryptocurrency, and more.</p>
            </div>
          </div>
          <div className="col-md-6 col-lg-4">
            <div className="bg-white rounded p-4 h-100">
              <i className="fas fa-globe fa-2x text-primary mb-3"></i>
              <h5 className="mb-2">World Coverage</h5>
              <p className="mb-0">We provide services in 80% of countries around the globe, spanning multiple continents.</p>
            </div>
          </div>
          <div className="col-md-6 col-lg-4">
            <div className="bg-white rounded p-4 h-100">
              <i className="fas fa-percentage fa-2x text-primary mb-3"></i>
              <h5 className="mb-2">Incredible Transaction Fee</h5>
              <p className="mb-0">Our transaction fees and rates are remarkably low for all members and market participants.</p>
            </div>
          </div>
          <div className="col-md-6 col-lg-4">
            <div className="bg-white rounded p-4 h-100">
              <i className="fas fa-shield-alt fa-2x text-primary mb-3"></i>
              <h5 className="mb-2">Secured Transactions</h5>
              <p className="mb-0">Your finances are protected with advanced technologies that guard against digital theft and unauthorized access.</p>
            </div>
          </div>
          <div className="col-md-6 col-lg-4">
            <div className="bg-white rounded p-4 h-100">
              <i className="fas fa-lock fa-2x text-primary mb-3"></i>
              <h5 className="mb-2">Strong Security</h5>
              <p className="mb-0">We offer robust protection against DDoS attacks with full end-to-end data encryption for every transaction.</p>
            </div>
          </div>
          <div className="col-md-6 col-lg-4">
            <div className="bg-white rounded p-4 h-100">
              <i className="fas fa-headset fa-2x text-primary mb-3"></i>
              <h5 className="mb-2">24/7 Support</h5>
              <p className="mb-0">Our customer care team is available at all times to assist you and provide solutions for all your needs.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* What We Offer End */}





    
    </>
  );
}
