import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import { apiRequest } from '../../lib/api';

export default function VerifyEmailPage() {
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState(searchParams.get('email') || '');
  const [code, setCode] = useState(searchParams.get('token') || '');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleVerify = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);
    try {
      const res = await apiRequest('verify-email', {
        method: 'POST',
        body: { email, code, token: code },
      });
      setMessage(res.message || 'Email verified successfully. You can now sign in.');
    } catch (err) {
      setError(err.message || 'Verification failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!email) {
      setError('Please enter your email address first.');
      return;
    }
    setError('');
    setMessage('');
    try {
      const res = await apiRequest('resend-verification-email', {
        method: 'POST',
        body: { email },
      });
      setMessage(res.message || 'Verification email resent.');
    } catch (err) {
      setError(err.message || 'Could not resend verification email.');
    }
  };

  return (
    <>
      <div className="container-fluid px-0">
        <div className="row g-0 min-vh-100">
          <div className="col-lg-6 d-none d-lg-block position-relative">
            <img
                src="/img/about-2.jpg"
                alt="Verify Email"
                className="w-100 h-100" style={{ objectFit: "cover" }} />
            <div className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center p-5 text-white" style={{ backgroundColor: "rgba(0, 0, 0, 0.55)" }}>
              <h2 className="text-white mb-3">NSE (Neural Stocks and EV/Shares)</h2>
              <p className="fs-5 mb-0">Build lasting financial growth with discipline, transparent reporting, and institutional-grade security.</p>
            </div>
          </div>
          <div className="col-lg-6 d-flex align-items-center justify-content-center bg-light p-4 p-md-5">
            <div className="w-100" style={{ maxWidth: "480px" }}>
                <h3 className="text-primary mb-2">Email Verification</h3>
                <p className="text-muted mb-4">
                  Enter your email and the verification code sent to your inbox.
                </p>
                {message && <div className="alert alert-success">{message}</div>}
                {error && <div className="alert alert-danger">{error}</div>}
                <form onSubmit={handleVerify}>
                  <div className="mb-3">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      className="form-control"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="mb-4">
                    <label className="form-label">Verification Code / Token</label>
                    <input
                      type="text"
                      className="form-control"
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary rounded-pill w-100 py-3 mb-3"
                    disabled={loading}
                  >
                    {loading ? 'Verifying...' : 'Verify Email'}
                  </button>
                  <button
                    type="button"
                    onClick={handleResend}
                    className="btn btn-outline-primary rounded-pill w-100 py-2"
                  >
                    Resend Verification Email
                  </button>
                </form>
                <p className="text-center mt-4 mb-0">
                  <Link to="/sign-in" className="text-primary fw-bold">
                    Back to Sign In
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
    </>
  );
}
