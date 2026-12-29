import ReportLayout from "../components/ReportLayout";
import ReportForm from "../components/ReportForm";

function ReportLost() {
  return (
    <ReportLayout
      type="lost"
      title="Report a lost item"
      subtitle="Tell us what you lost and where."
    >
      <ReportForm type="lost" />
    </ReportLayout>
  );
}

export default ReportLost;