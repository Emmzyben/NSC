import PageHeader from "../components/PageHeader";

export default function PackagesPage() {
  return (
    <>
      <PageHeader title="Investment Packages" breadcrumb="Packages" />

      {/* Packages Start */}
      <div className="container-fluid py-5">
        <div className="container py-5">
          <div
            className="text-center mx-auto pb-5"
            style={{ maxWidth: "800px" }}
          >
            <h4 className="text-primary">Investment Packages</h4>
            <h1 className="display-4">Choose Your Investment Package</h1>
          </div>
          <div className="row g-4 justify-content-center">
            <div className="col-md-6 col-lg-4">
              <div className="bg-light rounded p-5 h-100 d-flex flex-column">
                <div className="border-bottom pb-4 mb-4">
                  <h4 className="text-primary mb-1">Silver</h4>
                  <h1 className="display-5 mb-0">5%</h1>
                  <small className="text-uppercase text-muted fw-bold">
                    Daily Interest
                  </small>
                </div>
                <div className="mb-4 flex-grow-1">
                  <p className="mb-2 d-flex justify-content-between">
                    <span>Minimum Amount</span>
                    <strong>USD 1,000</strong>
                  </p>
                  <p className="mb-2 d-flex justify-content-between">
                    <span>Interval Type</span>
                    <strong>Partial</strong>
                  </p>
                  <p className="mb-2 d-flex justify-content-between">
                    <span>Get Interest Every</span>
                    <strong>1 Day</strong>
                  </p>
                  <p className="mb-0 d-flex justify-content-between">
                    <span>Duration</span>
                    <strong>1 Month</strong>
                  </p>
                </div>
                <a
                  href="#"
                  className="btn btn-primary rounded-pill py-3 px-5 mt-auto"
                >
                  Get Started
                </a>
              </div>
            </div>

            <div className="col-md-6 col-lg-4">
              <div className="bg-dark text-white rounded p-5 h-100 d-flex flex-column position-relative">
                <span className="badge bg-primary rounded-pill position-absolute top-0 end-0 m-3 px-3 py-2">
                  Most Popular
                </span>
                <div className="border-bottom border-secondary pb-4 mb-4">
                  <h4 className="text-primary mb-1">Gold</h4>
                  <h1 className="display-5 text-white mb-0">15%</h1>
                  <small className="text-uppercase text-light fw-bold">
                    Daily Interest
                  </small>
                </div>
                <div className="mb-4 flex-grow-1">
                  <p className="mb-2 d-flex justify-content-between">
                    <span>Minimum Amount</span>
                    <strong>USD 10,000</strong>
                  </p>
                  <p className="mb-2 d-flex justify-content-between">
                    <span>Interval Type</span>
                    <strong>Fixed</strong>
                  </p>
                  <p className="mb-2 d-flex justify-content-between">
                    <span>Get Interest Every</span>
                    <strong>1 Day</strong>
                  </p>
                  <p className="mb-0 d-flex justify-content-between">
                    <span>Duration</span>
                    <strong>1 Month</strong>
                  </p>
                </div>
                <a
                  href="#"
                  className="btn btn-primary rounded-pill py-3 px-5 mt-auto"
                >
                  Get Started
                </a>
              </div>
            </div>

            <div className="col-md-6 col-lg-4">
              <div className="bg-light rounded p-5 h-100 d-flex flex-column">
                <div className="border-bottom pb-4 mb-4">
                  <h4 className="text-primary mb-1">Diamond</h4>
                  <h1 className="display-5 mb-0">25%</h1>
                  <small className="text-uppercase text-muted fw-bold">
                    Daily Interest
                  </small>
                </div>
                <div className="mb-4 flex-grow-1">
                  <p className="mb-2 d-flex justify-content-between">
                    <span>Minimum Amount</span>
                    <strong>USD 25,000</strong>
                  </p>
                  <p className="mb-2 d-flex justify-content-between">
                    <span>Interval Type</span>
                    <strong>Fixed</strong>
                  </p>
                  <p className="mb-2 d-flex justify-content-between">
                    <span>Get Interest Every</span>
                    <strong>1 Day</strong>
                  </p>
                  <p className="mb-0 d-flex justify-content-between">
                    <span>Duration</span>
                    <strong>1 Month</strong>
                  </p>
                </div>
                <a
                  href="#"
                  className="btn btn-primary rounded-pill py-3 px-5 mt-auto"
                >
                  Get Started
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Packages End */}
    </>
  );
}
