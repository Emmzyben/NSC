import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <div className="container-fluid sticky-top px-0">
      <div
        className="position-absolute bg-dark"
        style={{ left: 0, top: 0, width: '100%', height: '100%' }}
      ></div>
      <div className="container px-0">
        <nav className="navbar navbar-expand-lg navbar-dark bg-white py-3 px-4">
          <Link to="/" className="navbar-brand p-0">
            <img
              src="/img/Logo.png"
              alt="White Park Capitals"
              style={{ height: '64px', width: 'auto' }}
            />
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarCollapse"
          >
            <span className="fa fa-bars"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarCollapse">
            <div className="navbar-nav ms-auto py-0">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `nav-item nav-link${isActive ? ' active' : ''}`
                }
              >
                Home
              </NavLink>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `nav-item nav-link${isActive ? ' active' : ''}`
                }
              >
                About
              </NavLink>
              <NavLink
                to="/service"
                className={({ isActive }) =>
                  `nav-item nav-link${isActive ? ' active' : ''}`
                }
              >
                Services
              </NavLink>
              <NavLink
                to="/packages"
                className={({ isActive }) =>
                  `nav-item nav-link${isActive ? ' active' : ''}`
                }
              >
                Packages
              </NavLink>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `nav-item nav-link${isActive ? ' active' : ''}`
                }
              >
                Contact
              </NavLink>
            </div>
            <div className="d-flex align-items-center flex-nowrap pt-xl-0">
              <Link
                to="/sign-in"
                className="btn btn-primary rounded-pill text-white py-2 px-4 ms-2 flex-wrap flex-sm-shrink-0"
              >
                Sign In
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}
