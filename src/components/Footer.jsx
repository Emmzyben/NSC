import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <>
      <div
        className="container-fluid footer py-5 wow fadeIn"
        data-wow-delay="0.2s"
      >
        <div className="container py-5">
          <div className="row g-5">
            <div className="col-md-6 col-lg-4">
              <div className="footer-item d-flex flex-column">
                <img
                  src="/img/Logo.png"
                  alt="White Park Capitals"
                  className="mb-3 align-self-start"
                  style={{ height: '42px', width: 'auto' }}
                />
                <p className="mb-3">
                  White Park Capitals helps individuals and
                  organizations build lasting financial growth through
                  disciplined strategies and transparent reporting.
                </p>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="footer-item d-flex flex-column">
                <h4 className="text-white mb-4">Explore</h4>
                <Link to="/">
                  <i className="fas fa-angle-right me-2"></i> Home
                </Link>
                <Link to="/about">
                  <i className="fas fa-angle-right me-2"></i> About Us
                </Link>
                <Link to="/service">
                  <i className="fas fa-angle-right me-2"></i> Services
                </Link>
                <Link to="/packages">
                  <i className="fas fa-angle-right me-2"></i> Packages
                </Link>
                <Link to="/contact">
                  <i className="fas fa-angle-right me-2"></i> Contact Us
                </Link>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="footer-item d-flex flex-column">
                <h4 className="text-white mb-4">Contact Info</h4>
                <span className="text-body mb-2">
                  <i className="fa fa-map-marker-alt me-2"></i>New York, USA
                </span>
                <a href="mailto:support@White Park Capitals-platform.com">
                  <i className="fas fa-envelope me-2"></i>{' '}
                  support@White Park Capitals-platform.com
                </a>

              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid copyright py-4">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-md-6 text-center text-md-start mb-md-0">
              <span className="text-body">
                <Link to="/" className="border-bottom text-primary">
                  <i className="fas fa-copyright text-light me-2"></i>White Park Capitals
                  (Neural Stocks and EV/Shares)
                </Link>
                , All rights reserved.
              </span>
            </div>
          </div>
        </div>
      </div>

      <a href="#" className="btn btn-primary btn-lg-square back-to-top">
        <i className="fa fa-arrow-up"></i>
      </a>
    </>
  );
}
