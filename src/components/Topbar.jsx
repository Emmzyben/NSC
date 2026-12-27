import CryptoTicker from './CryptoTicker';

export default function Topbar() {
  return (
    <div className="container-fluid topbar bg-white px-0 d-none d-lg-block">
      <div className="container px-0">
        <div className="row gx-0 align-items-center" style={{ height: '45px' }}>
          <div className="col-lg-4 text-center text-lg-start mb-lg-0">
            <div className="d-flex flex-wrap">
              <a
                href="mailto:support@nse-platform.com"
                className="text-muted me-0"
              >
                <i className="fas fa-envelope text-primary me-2"></i>
                support@nse-platform.com
              </a>
            </div>
          </div>
          <div
            className="col-lg-8 text-end overflow-hidden"
            style={{ height: '45px', maxHeight: '45px' }}
          >
            <CryptoTicker />
          </div>
        </div>
      </div>
    </div>
  );
}
