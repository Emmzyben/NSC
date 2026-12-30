import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import { apiRequest } from '../../lib/api';

export default function SignUpPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    username: '',
    email: '',
    phone: '',
    password: '',
    transaction_pin: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await apiRequest('signup', { method: 'POST', body: form });
      navigate(`/verify-email?email=${encodeURIComponent(form.email)}`);
    } catch (err) {
      setError(err.message || 'Registration failed.');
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
                alt="Create Account"
                className="w-100 h-100" style={{ objectFit: "cover" }} />
            <div className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center p-5 text-white" style={{ backgroundColor: "rgba(0, 0, 0, 0.55)" }}>
              <h2 className="text-white mb-3">White Park Capitals</h2>
              <p className="fs-5 mb-0">Build lasting financial growth with discipline, transparent reporting, and institutional-grade security.</p>
            </div>
          </div>
          <div className="col-lg-6 d-flex align-items-center justify-content-center bg-light p-4 p-md-5">
            <div className="w-100" style={{ maxWidth: "480px" }}>
                <h3 className="text-primary mb-2">Join White Park Capitals</h3>
                <p className="text-muted mb-4">
                  Create your account to start building disciplined financial growth.
                </p>
                {error && <div className="alert alert-danger">{error}</div>}
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label">First Name</label>
                      <input
                        type="text"
                        name="first_name"
                        className="form-control"
                        value={form.first_name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Last Name</label>
                      <input
                        type="text"
                        name="last_name"
                        className="form-control"
                        value={form.last_name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Username</label>
                      <input
                        type="text"
                        name="username"
                        className="form-control"
                        value={form.username}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Phone (Optional)</label>
                      <input
                        type="text"
                        name="phone"
                        className="form-control"
                        placeholder="+12345678901"
                        value={form.phone}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        className="form-control"
                        value={form.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Password</label>
                      <input
                        type="password"
                        name="password"
                        className="form-control"
                        value={form.password}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">4-Digit Transaction PIN</label>
                      <input
                        type="password"
                        name="transaction_pin"
                        maxLength={4}
                        pattern="\d{4}"
                        className="form-control"
                        placeholder="4 digits"
                        value={form.transaction_pin}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary rounded-pill w-100 py-3 mt-4"
                    disabled={loading}
                  >
                    {loading ? 'Creating Account...' : 'Create Account'}
                  </button>
                </form>
                <p className="text-center mt-4 mb-0">
                  Already have an account?{' '}
                  <Link to="/sign-in" className="text-primary fw-bold">
                    Sign In
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
    </>
  );
}
