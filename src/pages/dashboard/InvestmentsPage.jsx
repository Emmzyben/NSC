import { useEffect, useState } from 'react';
import { TrendingUp, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import { apiRequest } from '../../lib/api';

const fmt = (v) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(Number(v || 0));

export default function InvestmentsPage() {
  const [plans, setPlans] = useState([]);
  const [myInvestments, setMyInvestments] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadData = async () => {
    try {
      const [p, m] = await Promise.all([
        apiRequest('investment-plans'),
        apiRequest('my-investments'),
      ]);
      const fetchedPlans = p.plans || [];
      setPlans(fetchedPlans);
      if (!selectedPlan && fetchedPlans.length > 0) {
        setSelectedPlan(fetchedPlans[0].id);
      }
      setMyInvestments(m.investments || []);
    } catch (err) {
      setError(err.message || 'Unable to load investments.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleBuy = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setSubmitting(true);
    try {
      const res = await apiRequest('buy-investment', {
        method: 'POST',
        body: { plan_id: selectedPlan, amount: Number(amount) },
      });
      setMessage(res.message || 'Investment package activated successfully.');
      setAmount('');
      await loadData();
    } catch (err) {
      setError(err.message || 'Failed to activate package.');
    } finally {
      setSubmitting(false);
    }
  };

  const totalInvested = myInvestments.reduce(
    (sum, inv) => sum + Number(inv.amount || 0),
    0
  );

  return (
    <div className="py-2">
      {/* Header Banner */}
      <div
        className="rounded-4 p-4 p-md-5 text-white mb-4 shadow-sm d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3"
        style={{
          background: 'linear-gradient(135deg, #102147 0%, #1a3673 100%)',
        }}
      >
        <div>
          <span
            className="badge rounded-pill px-3 py-2 mb-2"
            style={{ backgroundColor: 'rgba(68, 210, 246, 0.18)', color: '#44D2F6' }}
          >
            <TrendingUp size={14} className="me-1" /> Wealth Growth
          </span>
          <h3 className="text-white mb-1">Investment Packages</h3>
          <p className="text-light opacity-75 mb-0">
            Select a tier, fund your portfolio, and track daily returns in real time.
          </p>
        </div>
        <div className="d-flex gap-4">
          <div>
            <small className="text-light opacity-75 d-block">Total Invested</small>
            <h4 className="mb-0 fw-bold" style={{ color: '#44D2F6' }}>
              {fmt(totalInvested)}
            </h4>
          </div>
          <div>
            <small className="text-light opacity-75 d-block">Active Plans</small>
            <h4 className="text-white mb-0 fw-bold">{myInvestments.length}</h4>
          </div>
        </div>
      </div>

      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      {/* Package Cards */}
      {loading ? (
        <div className="bg-white rounded-4 p-5 text-center text-muted shadow-sm mb-4">
          Loading investment packages...
        </div>
      ) : (
        <div className="row g-4 mb-4">
          {plans.map((plan) => {
            const isSelected = selectedPlan === plan.id;
            const isFeatured = Boolean(plan.featured);
            return (
              <div key={plan.id} className="col-md-6 col-lg-4">
                <div
                  onClick={() => setSelectedPlan(plan.id)}
                  role="button"
                  className="rounded-4 p-4 h-100 d-flex flex-column shadow-sm position-relative"
                  style={{
                    backgroundColor: isFeatured ? '#102147' : '#ffffff',
                    color: isFeatured ? '#ffffff' : '#102147',
                    border: isSelected
                      ? '2px solid #44D2F6'
                      : '1px solid #e5e7eb',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {isFeatured && (
                    <span
                      className="badge rounded-pill position-absolute top-0 end-0 m-3 px-3 py-2"
                      style={{ backgroundColor: '#44D2F6', color: '#102147' }}
                    >
                      Most Popular
                    </span>
                  )}
                  <div className="mb-3">
                    <h5
                      className="fw-bold mb-1"
                      style={{ color: isFeatured ? '#44D2F6' : '#102147' }}
                    >
                      {plan.type || plan.name} {plan.account || ''}
                    </h5>
                    <div className="d-flex align-items-baseline gap-2">
                      <span className="display-6 fw-bold">
                        {plan.rate ?? plan.roi_percentage ?? 0}%
                      </span>
                      <small className={isFeatured ? 'text-light opacity-75' : 'text-muted'}>
                        {plan.label || 'DAILY INTEREST'}
                      </small>
                    </div>
                  </div>
                  <div className="mb-4 flex-grow-1 small">
                    <div className="d-flex justify-content-between py-1 border-bottom border-opacity-10">
                      <span className={isFeatured ? 'text-light opacity-75' : 'text-muted'}>
                        Minimum Amount
                      </span>
                      <strong>{fmt(plan.minimum_amount ?? plan.min_amount)}</strong>
                    </div>
                    <div className="d-flex justify-content-between py-1 border-bottom border-opacity-10">
                      <span className={isFeatured ? 'text-light opacity-75' : 'text-muted'}>
                        Interval Type
                      </span>
                      <strong>{plan.interval_type || 'Fixed'}</strong>
                    </div>
                    <div className="d-flex justify-content-between py-1">
                      <span className={isFeatured ? 'text-light opacity-75' : 'text-muted'}>
                        Duration
                      </span>
                      <strong>{plan.duration_days || 30} Days</strong>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedPlan(plan.id)}
                    className="btn rounded-pill w-100 fw-bold py-2"
                    style={{
                      backgroundColor: isSelected
                        ? '#44D2F6'
                        : isFeatured
                        ? 'rgba(255,255,255,0.12)'
                        : '#102147',
                      color: isSelected ? '#102147' : '#ffffff',
                      border: 'none',
                    }}
                  >
                    {isSelected ? 'Selected' : 'Select Package'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Activate & Active Investments */}
      <div className="row g-4">
        <div className="col-lg-4">
          <div className="bg-white rounded-4 p-4 shadow-sm h-100">
            <h5 className="fw-bold mb-3" style={{ color: '#102147' }}>
              <ShieldCheck size={18} className="me-2" style={{ color: '#44D2F6' }} />
              Activate Package
            </h5>
            <form onSubmit={handleBuy}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Selected Package</label>
                <select
                  className="form-select"
                  value={selectedPlan}
                  onChange={(e) => setSelectedPlan(e.target.value)}
                  required
                >
                  <option value="">Choose a package...</option>
                  {plans.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.type || p.name} (Min {fmt(p.minimum_amount ?? p.min_amount)})
                    </option>
                  ))}
                </select>
              </div>
              <div className="mb-4">
                <label className="form-label fw-semibold">Amount (USD)</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Enter amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="btn rounded-pill w-100 py-2 fw-bold text-white"
                style={{ backgroundColor: '#102147', border: 'none' }}
              >
                {submitting ? 'Activating...' : 'Activate Investment'}
              </button>
            </form>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="bg-white rounded-4 p-4 shadow-sm h-100">
            <h5 className="fw-bold mb-3" style={{ color: '#102147' }}>
              My Active Investments
            </h5>
            {myInvestments.length === 0 ? (
              <div className="text-center py-4 text-muted">
                No active investments yet. Select a package to get started.
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table align-middle mb-0">
                  <thead style={{ backgroundColor: '#f7fafb' }}>
                    <tr>
                      <th>Package</th>
                      <th>Amount</th>
                      <th>Days Run</th>
                      <th>Amount Earned</th>
                      <th>Status</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {myInvestments.map((inv) => {
                      const matchedPlan = plans.find((p) => p.id === inv.plan_id);
                      const duration = Number(inv.duration_days || matchedPlan?.duration_days || 30);
                      const rate = Number(inv.rate || matchedPlan?.rate || 0);
                      const createdTime = inv.created_at ? new Date(inv.created_at).getTime() : Date.now();
                      const elapsedDays = Math.max(
                        0,
                        Math.min(duration, Math.floor((Date.now() - createdTime) / (1000 * 60 * 60 * 24)))
                      );
                      const daysRun = inv.days_run !== undefined ? Number(inv.days_run) : elapsedDays;
                      const earned =
                        inv.amount_earned !== undefined
                          ? Number(inv.amount_earned)
                          : Number(inv.amount || 0) * (rate / 100) * daysRun;

                      return (
                        <tr key={inv.id}>
                          <td className="fw-semibold text-capitalize">
                            {inv.plan_name || matchedPlan?.type || inv.plan_id}
                          </td>
                          <td>{fmt(inv.amount)}</td>
                          <td>
                            {daysRun} / {duration} Days
                          </td>
                          <td className="fw-bold text-success">{fmt(earned)}</td>
                          <td>
                            <span className="badge bg-success-subtle text-success rounded-pill px-3">
                              <CheckCircle2 size={12} className="me-1" />
                              {inv.status || 'Active'}
                            </span>
                          </td>
                          <td className="text-muted">
                            <Clock size={12} className="me-1" />
                            {inv.created_at}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
