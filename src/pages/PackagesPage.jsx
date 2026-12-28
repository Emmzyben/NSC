import PageHeader from "../components/PageHeader";
import InvestmentPackagesSection from "../components/InvestmentPackagesSection";

export default function PackagesPage() {
  return (
    <>
      <PageHeader title="Investment Packages" breadcrumb="Packages" />
      <InvestmentPackagesSection />
    </>
  );
}
