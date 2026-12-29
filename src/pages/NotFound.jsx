import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";

function NotFound() {
  return (
    <div className="container page">
      <PageHeader
        title="404: Page not found"
        subtitle="The page you are looking for does not exist."
      />
      <Link to="/" className="btn btn--primary">
        Back to Home
      </Link>
    </div>
  );
}

export default NotFound;