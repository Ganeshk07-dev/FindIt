import ReportLayout from "../components/ReportLayout";
import ReportForm from "../components/ReportForm";

function ReportFound() {
  return (
    <ReportLayout
      type="found"
      title="Report a found item"
      subtitle="Help someone get their belongings back."
    >
      <ReportForm type="found" />
    </ReportLayout>
  );
}

export default ReportFound;