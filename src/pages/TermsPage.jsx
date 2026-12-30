import PageHeader from "../components/PageHeader";

export default function TermsPage() {
  return (
    <>
      <PageHeader title="Terms of Service" breadcrumb="Terms of Service" />

      <div className="container-fluid bg-light py-5">
        <div className="container py-5">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="bg-white rounded p-4 p-md-5 shadow-sm">
                <p className="text-muted mb-4">
                  Last updated: December 30, 2026
                </p>

                <h4 className="text-primary mb-3">1. Acceptance of Terms</h4>
                <p className="mb-4">
                  By accessing or using the White Park Capitals website, platform,
                  and related services, you agree to be bound by these Terms of
                  Service and all applicable laws and regulations. If you do not
                  agree with any part of these terms, you must not use our
                  services.
                </p>

                <h4 className="text-primary mb-3">2. Eligibility & Account Registration</h4>
                <p className="mb-4">
                  You must be at least 18 years old and legally capable of
                  entering into binding agreements to open an account with White
                  Park Capitals. You agree to provide accurate, current, and
                  complete information during registration and to keep your
                  account credentials and PIN confidential.
                </p>

                <h4 className="text-primary mb-3">3. Identity Verification (KYC)</h4>
                <p className="mb-4">
                  To comply with applicable financial regulations and protect
                  our platform against fraud, we may require you to complete
                  Know Your Customer (KYC) verification. Certain account
                  features, transfers, or withdrawals may be restricted until
                  your identity is verified.
                </p>

                <h4 className="text-primary mb-3">4. Deposits, Transfers & Fees</h4>
                <p className="mb-4">
                  All deposits, local transfers, international wires, and card
                  requests are subject to review, processing times, and
                  applicable transaction limits. You are responsible for
                  verifying recipient details before authorizing any transfer.
                </p>

                <h4 className="text-primary mb-3">5. Prohibited Activities</h4>
                <p className="mb-4">
                  You agree not to use White Park Capitals for any unlawful
                  purpose, including money laundering, fraud, unauthorized
                  access, or any activity that disrupts or compromises the
                  security and integrity of our systems.
                </p>

                <h4 className="text-primary mb-3">6. Limitation of Liability</h4>
                <p className="mb-4">
                  To the fullest extent permitted by law, White Park Capitals
                  shall not be liable for any indirect, incidental, special, or
                  consequential damages arising from your use of or inability to
                  use the platform, including market fluctuations or third-party
                  service interruptions.
                </p>

                <h4 className="text-primary mb-3">7. Changes to Terms</h4>
                <p className="mb-4">
                  We reserve the right to update or modify these Terms of
                  Service at any time. Continued use of the platform after
                  changes are posted constitutes acceptance of the revised
                  terms.
                </p>

                <h4 className="text-primary mb-3">8. Contact Us</h4>
                <p className="mb-0">
                  If you have any questions about these Terms of Service, please
                  contact our support team at{" "}
                  <a href="mailto:support@nse-platform.com">
                    support@nse-platform.com
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
