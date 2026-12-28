import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../lib/api';

const fmt = (v) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(Number(v || 0));

export default function InvestmentPackagesSection() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest('investment-plans')
      .then((res) => setPlans(res.plans || []))
      .catch(() => setPlans([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div id="packages" className="container-fluid py-5">
      <div className="container py-5">
        <div
          className="text-center mx-auto pb-5"
          style={{ maxWidth: '800px' }}
        >
          <h4 className="text-primary">Investment Packages</h4>
          <h1 className="display-4">Choose Your Investment Package</h1>
        </div>

        {loading ? (
          <div className="text-center py-4 text-muted">
            Loading investment packages...
          </div>
        ) : plans.length === 0 ? (
          <div className="text-center py-4 text-muted">
            No investment packages available right now.
          </div>
        ) : (
          <div className="row g-4 justify-content-center">
            {plans.map((plan, index) => {
              const isFeatured = Boolean(plan.featured);
              return (
                <div key={plan.id} className="col-md-6 col-lg-4">
                  <div
                    className={`${
                      isFeatured ? 'bg-dark text-white position-relative' : 'bg-light'
                    } rounded p-5 h-100 d-flex flex-column`}
                  >
                    {isFeatured && (
                      <span className="badge bg-primary rounded-pill position-absolute top-0 end-0 m-3 px-3 py-2">
                        Most Popular
                      </span>
                    )}
                    <div
                      className={`border-bottom ${
                        isFeatured ? 'border-secondary' : ''
                      } pb-4 mb-4`}
                    >
                      <h4 className="text-primary mb-1">
                        {plan.type || plan.name} {plan.account || ''}
                      </h4>
                      <h1
                        className={`display-5 mb-0 ${
                          isFeatured ? 'text-white' : ''
                        }`}
                      >
                        {plan.rate ?? plan.roi_percentage ?? 0}%
                      </h1>
                      <small
                        className={`text-uppercase fw-bold ${
                          isFeatured ? 'text-light' : 'text-muted'
                        }`}
                      >
                        {plan.label || 'DAILY INTEREST'}
                      </small>
                    </div>
                    <div className="mb-4 flex-grow-1">
                      <p className="mb-2 d-flex justify-content-between">
                        <span>Minimum Amount</span>
                        <strong>{fmt(plan.minimum_amount ?? plan.min_amount)}</strong>
                      </p>
                      {plan.max_amount ? (
                        <p className="mb-2 d-flex justify-content-between">
                          <span>Maximum Amount</span>
                          <strong>{fmt(plan.max_amount)}</strong>
                        </p>
                      ) : null}
                      {plan.interval_type ? (
                        <p className="mb-2 d-flex justify-content-between">
                          <span>Interval Type</span>
                          <strong>{plan.interval_type}</strong>
                        </p>
                      ) : null}
                      <p className="mb-0 d-flex justify-content-between">
                        <span>Duration</span>
                        <strong>
                          {plan.duration_days
                            ? `${plan.duration_days} Days`
                            : plan.duration || '1 Month'}
                        </strong>
                      </p>
                    </div>
                    <Link
                      to="/sign-up"
                      className="btn btn-primary rounded-pill py-3 px-5 mt-auto"
                    >
                      Get Started
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
