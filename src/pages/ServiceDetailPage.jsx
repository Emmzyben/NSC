import { useParams, Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";

const SERVICES_DATA = {
  "spacex-shares": {
    title: "SpaceX Shares",
    subtitle: "Private Aerospace Equity",
    icon: "fas fa-rocket",
    image: "/img/service-1.jpg",
    overview:
      "SpaceX is one of the world's most valuable private aerospace and satellite-internet companies. Through White Park Capitals, members gain structured exposure to SpaceX shares without needing institutional minimums.",
    highlights: [
      "Direct exposure to leading private aerospace and Starlink growth.",
      "Structured for long-term capital appreciation with transparent reporting.",
      "Accessible through our Silver, Gold, and Diamond investment packages.",
    ],
  },
  "global-stocks": {
    title: "Global Stocks",
    subtitle: "Blue-Chip & Growth Equities",
    icon: "fas fa-chart-line",
    image: "/img/service-2.jpg",
    overview:
      "Invest in top-performing blue-chip and high-growth equities across US and international markets. Our analysts curate resilient companies with strong fundamentals and consistent upside.",
    highlights: [
      "Diversified exposure across technology, energy, healthcare, and finance.",
      "Active risk management and periodic portfolio rebalancing.",
      "Real-time performance tracking from your member dashboard.",
    ],
  },
  cryptocurrency: {
    title: "Cryptocurrency",
    subtitle: "Institutional-Grade Digital Assets",
    icon: "fab fa-bitcoin",
    image: "/img/service-4.jpg",
    overview:
      "Capture digital-asset growth through Bitcoin, Ethereum, and vetted cryptocurrencies with institutional custody, disciplined allocation, and automated risk controls.",
    highlights: [
      "Focus on high-liquidity, vetted digital assets.",
      "Protected by bank-grade encryption and cold-storage custody.",
      "Daily interest credited seamlessly to your account.",
    ],
  },
  "managed-portfolios": {
    title: "Managed ROI Portfolios",
    subtitle: "Diversified Multi-Asset Strategy",
    icon: "fas fa-shield-alt",
    image: "/img/service-3.jpg",
    overview:
      "Let our experienced analysts diversify your capital across SpaceX shares, global stocks, and cryptocurrency for steady, risk-managed returns tailored to your goals.",
    highlights: [
      "Hands-free portfolio management by seasoned market specialists.",
      "Balanced allocation designed to protect capital and maximize returns.",
      "Flexible withdrawals and 24/7 dedicated member support.",
    ],
  },
};

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = SERVICES_DATA[slug] || SERVICES_DATA["spacex-shares"];

  return (
    <>
      <PageHeader title={service.title} breadcrumb={service.title} />

      <div className="container-fluid py-5">
        <div className="container py-5">
          <div className="row g-5 align-items-center">
            <div className="col-lg-5">
              <img
                src={service.image}
                className="img-fluid rounded w-100"
                alt={service.title}
              />
            </div>
            <div className="col-lg-7">
              <h4 className="text-primary">{service.subtitle}</h4>
              <h1 className="display-5 mb-4">{service.title}</h1>
              <p className="mb-4">{service.overview}</p>
              <div className="mb-4">
                {service.highlights.map((item, i) => (
                  <p key={i} className="mb-2">
                    <i className="fa fa-check text-primary me-2"></i>
                    {item}
                  </p>
                ))}
              </div>
              <Link
                to="/packages"
                className="btn btn-primary rounded-pill py-3 px-5 me-3"
              >
                View Packages
              </Link>
              <Link
                to="/service"
                className="btn btn-dark rounded-pill py-3 px-5"
              >
                All Services
              </Link>
            </div>
          </div>

          {/* Steps to Get Started */}
          <div className="row g-4 mt-5 pt-4">
            <div className="col-12 text-center mb-3">
              <h4 className="text-primary">How It Works</h4>
              <h2 className="display-6">Steps to Get Started</h2>
            </div>
            <div className="col-md-4">
              <div className="bg-light rounded p-4 h-100">
                <h3 className="text-primary mb-3">01. Create Your Account</h3>
                <p className="mb-0">
                  Sign up on White Park Capitals in minutes and complete your profile to unlock
                  full platform access.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="bg-light rounded p-4 h-100">
                <h3 className="text-primary mb-3">02. Choose a Package</h3>
                <p className="mb-0">
                  Select Silver, Gold, or Diamond based on your target daily
                  interest and minimum deposit.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="bg-light rounded p-4 h-100">
                <h3 className="text-primary mb-3">03. Fund &amp; Track Growth</h3>
                <p className="mb-0">
                  Fund your account via card, bank transfer, or crypto and
                  monitor your daily returns in real time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
