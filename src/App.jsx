import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import DashboardLayout from './components/DashboardLayout';
import ProtectedRoute from './components/ProtectedRoute';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import TermsPage from './pages/TermsPage';
import ServicePage from './pages/ServicePage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import PackagesPage from './pages/PackagesPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';

import SignInPage from './pages/auth/SignInPage';
import SignUpPage from './pages/auth/SignUpPage';
import VerifyEmailPage from './pages/auth/VerifyEmailPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';

import DashboardPage from './pages/dashboard/DashboardPage';
import InvestmentsPage from './pages/dashboard/InvestmentsPage';
import DepositPage from './pages/dashboard/DepositPage';
import TransferPage from './pages/dashboard/LocalTransferPage';
import InternationalWirePage from './pages/dashboard/InternationalWirePage';
import TransactionsPage from './pages/dashboard/TransactionsPage';
import CardsPage from './pages/dashboard/CardsPage';
import ApplyCardPage from './pages/dashboard/ApplyCardPage';
import MakeDepositPage from './pages/dashboard/MakeDepositPage';
import WireTransferPage from './pages/dashboard/WireTransferPage';
import CryptoTransferPage from './pages/dashboard/CryptoTransferPage';
import PayPalTransferPage from './pages/dashboard/PayPalTransferPage';
import WiseTransferPage from './pages/dashboard/WiseTransferPage';
import CashAppTransferPage from './pages/dashboard/CashAppTransferPage';
import ZelleTransferPage from './pages/dashboard/ZelleTransferPage';
import VenmoTransferPage from './pages/dashboard/VenmoTransferPage';
import RevolutTransferPage from './pages/dashboard/RevolutTransferPage';
import AlipayTransferPage from './pages/dashboard/AlipayTransferPage';
import SkrillTransferPage from './pages/dashboard/SkrillTransferPage';
import WeChatPayTransferPage from './pages/dashboard/WeChatPayTransferPage';
import SettingsPage from './pages/dashboard/SettingsPage';
import KYCPage from './pages/dashboard/KYCPage';
import SupportPage from './pages/dashboard/SupportPage';

import AdminDashboardPage from './pages/admin/AdminDashboardPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public & Auth Routes */}
        <Route path="/" element={<Layout><HomePage /></Layout>} />
        <Route path="/about" element={<Layout><AboutPage /></Layout>} />
        <Route path="/terms" element={<Layout><TermsPage /></Layout>} />
        <Route path="/service" element={<Layout><ServicePage /></Layout>} />
        <Route path="/service/:slug" element={<Layout><ServiceDetailPage /></Layout>} />
        <Route path="/packages" element={<Layout><PackagesPage /></Layout>} />
        <Route path="/contact" element={<Layout><ContactPage /></Layout>} />

        <Route path="/sign-in" element={<Layout><SignInPage /></Layout>} />
        <Route path="/sign-up" element={<Layout><SignUpPage /></Layout>} />
        <Route path="/verify-email" element={<Layout><VerifyEmailPage /></Layout>} />
        <Route path="/forgot-password" element={<Layout><ForgotPasswordPage /></Layout>} />

        {/* Protected User Dashboard Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardPage />} />
          <Route path="investments" element={<InvestmentsPage />} />
          <Route path="deposit" element={<DepositPage />} />
          <Route path="deposits" element={<DepositPage />} />
          <Route path="transfer" element={<TransferPage />} />
          <Route path="localtransfer" element={<TransferPage />} />
          <Route path="internationaltransfer" element={<InternationalWirePage />} />
          <Route path="transactions" element={<TransactionsPage />} />
          <Route path="cards" element={<CardsPage />} />
          <Route path="cards/apply" element={<ApplyCardPage />} />
          <Route path="apply-card" element={<ApplyCardPage />} />
          <Route path="deposits/make" element={<MakeDepositPage />} />
          <Route path="make-deposit" element={<MakeDepositPage />} />
          <Route path="internationaltransfer/wire" element={<WireTransferPage />} />
          <Route path="internationaltransfer/crypto" element={<CryptoTransferPage />} />
          <Route path="internationaltransfer/paypal" element={<PayPalTransferPage />} />
          <Route path="internationaltransfer/wise" element={<WiseTransferPage />} />
          <Route path="internationaltransfer/cashapp" element={<CashAppTransferPage />} />
          <Route path="internationaltransfer/zelle" element={<ZelleTransferPage />} />
          <Route path="internationaltransfer/venmo" element={<VenmoTransferPage />} />
          <Route path="internationaltransfer/revolut" element={<RevolutTransferPage />} />
          <Route path="internationaltransfer/alipay" element={<AlipayTransferPage />} />
          <Route path="internationaltransfer/skrill" element={<SkrillTransferPage />} />
          <Route path="internationaltransfer/wechatpay" element={<WeChatPayTransferPage />} />



          <Route path="settings" element={<SettingsPage />} />
          <Route path="kyc" element={<KYCPage />} />
          <Route path="support" element={<SupportPage />} />
        </Route>

        {/* Protected Admin Route */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboardPage />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Layout><NotFoundPage /></Layout>} />
      </Routes>
    </BrowserRouter>
  );
}
