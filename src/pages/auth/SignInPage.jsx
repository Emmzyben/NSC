import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import { apiRequest, setAuthToken, setCurrentUser } from '../../lib/api';

export default function SignInPage() {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await apiRequest('login', {
        method: 'POST',
        body: { identifier, email: identifier, username: identifier, password },
      });
      if (res.token) setAuthToken(res.token);
      if (res.user) setCurrentUser(res.user);
      navigate(res.user?.is_admin ? '/admin' : '/dashboard');
    } catch (err) {
      setError(err.message || 'Sign in failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="container-fluid px-0">
        <div className="row g-0 min-vh-100">
          <div className="col-lg-6 d-none d-lg-block position-relative">
            <img
                src="/img/about-2.jpg"
                alt="Sign In"
                className="w-100 h-100" style={{ objectFit: "cover" }} />
            <div className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center p-5 text-white" style={{ backgroundColor: "rgba(0, 0, 0, 0.55)" }}>
              <h2 className="text-white mb-3">White Park Capitals</h2>
              <p className="fs-5 mb-0">Build lasting financial growth with discipline, transparent reporting, and institutional-grade security.</p>
            </div>
          </div>
          <div className="col-lg-6 d-flex align-items-center justify-content-center bg-light p-4 p-md-5">
            <div className="w-100" style={{ maxWidth: "480px" }}>
                <h3 className="text-primary mb-2">Welcome Back</h3>
                <p className="text-muted mb-4">
                  Sign in to access your White Park Capitals portfolio and dashboard.
                </p>
                {error && <div className="alert alert-danger">{error}</div>}
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Email or Username</label>
                    <input
                      type="text"
                      className="form-control"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input
                      type="password"
                      className="form-control"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <Link to="/forgot-password" className="text-primary small">
                      Forgot Password?
                    </Link>

                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary rounded-pill w-100 py-3"
                    disabled={loading}
                  >
                    {loading ? 'Signing In...' : 'Sign In'}
                  </button>
                </form>
                <p className="text-center mt-4 mb-0">
                  Don&apos;t have an account?{' '}
                  <Link to="/sign-up" className="text-primary fw-bold">
                    Create Account
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
    </>
  );
}
