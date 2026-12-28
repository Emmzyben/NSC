import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import { apiRequest } from '../../lib/api';

export default function ForgotPasswordPage() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleRequestCode = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);
    try {
      const res = await apiRequest('request-password-reset', {
        method: 'POST',
        body: { email },
      });
      setMessage(res.message || 'Reset code sent to your email.');
      setStep(2);
    } catch (err) {
      setError(err.message || 'Failed to send reset code.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);
    try {
      const res = await apiRequest('verify-reset-code', {
        method: 'POST',
        body: { email, code },
      });
      setMessage(res.message || 'Code verified. Enter your new password.');
      setStep(3);
    } catch (err) {
      setError(err.message || 'Invalid reset code.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);
    try {
      const res = await apiRequest('reset-password', {
        method: 'POST',
        body: { email, code, password, new_password: password },
      });
      setMessage(res.message || 'Password reset successfully. You can now sign in.');
    } catch (err) {
      setError(err.message || 'Password reset failed.');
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
                alt="Reset Password"
                className="w-100 h-100" style={{ objectFit: "cover" }} />
            <div className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center p-5 text-white" style={{ backgroundColor: "rgba(0, 0, 0, 0.55)" }}>
              <h2 className="text-white mb-3">NSE (Neural Stocks and EV/Shares)</h2>
              <p className="fs-5 mb-0">Build lasting financial growth with discipline, transparent reporting, and institutional-grade security.</p>
            </div>
          </div>
          <div className="col-lg-6 d-flex align-items-center justify-content-center bg-light p-4 p-md-5">
            <div className="w-100" style={{ maxWidth: "480px" }}>
                <h3 className="text-primary mb-2">Reset Password</h3>
                <p className="text-muted mb-4">
                  {step === 1 && 'Enter your email address to receive a reset code.'}
                  {step === 2 && 'Enter the reset code sent to your email.'}
                  {step === 3 && 'Choose a new password for your account.'}
                </p>
                {message && <div className="alert alert-success">{message}</div>}
                {error && <div className="alert alert-danger">{error}</div>}

                {step === 1 && (
                  <form onSubmit={handleRequestCode}>
                    <div className="mb-4">
                      <label className="form-label">Email Address</label>
                      <input
                        type="email"
                        className="form-control"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="btn btn-primary rounded-pill w-100 py-3"
                      disabled={loading}
                    >
                      {loading ? 'Sending...' : 'Send Reset Code'}
                    </button>
                  </form>
                )}

                {step === 2 && (
                  <form onSubmit={handleVerifyCode}>
                    <div className="mb-4">
                      <label className="form-label">Reset Code</label>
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
                      className="btn btn-primary rounded-pill w-100 py-3"
                      disabled={loading}
                    >
                      {loading ? 'Verifying...' : 'Verify Code'}
                    </button>
                  </form>
                )}

                {step === 3 && (
                  <form onSubmit={handleResetPassword}>
                    <div className="mb-4">
                      <label className="form-label">New Password</label>
                      <input
                        type="password"
                        className="form-control"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="btn btn-primary rounded-pill w-100 py-3"
                      disabled={loading}
                    >
                      {loading ? 'Updating...' : 'Reset Password'}
                    </button>
                  </form>
                )}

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
