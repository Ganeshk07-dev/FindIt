
import { Link } from "react-router-dom";
import {
  UserRound,
  Mail,
  FileText,
  PackageSearch,
  PackageCheck,
  CheckCircle,
  Plus,
} from "lucide-react";
import useAuth from "../hooks/useAuth";
import useItems from "../hooks/useItems";
import ItemCard from "../components/ItemCard";
import "./Profile.css";

function Profile() {
  const { user } = useAuth();
  const { items } = useItems();

  // Only reports created by the logged-in user
  const myReports = items.filter((item) => item.ownerId === user.id);

  const lostCount = myReports.filter((item) => item.type === "lost").length;
  const foundCount = myReports.filter((item) => item.type === "found").length;
  const resolvedCount = myReports.filter(
    (item) => item.status === "resolved"
  ).length;

  return (
    <section className="profile-page">
      <div className="profile-container">
        <div className="profile-header">
          <div>
            <span className="profile-eyebrow">ACCOUNT OVERVIEW</span>
            <h1>My Profile</h1>
            <p>Manage your account and keep track of your reports.</p>
          </div>
        </div>

        <div className="profile-user-card">
          <div className="profile-avatar">
            {user.name.charAt(0).toUpperCase()}
          </div>

          <div className="profile-user-info">
            <h2>{user.name}</h2>
            <p>
              <Mail size={16} />
              {user.email}
            </p>
          </div>
          <span className="profile-member-badge">FindIt Member</span>
        </div>

        <div className="profile-stats">
          <div className="profile-stat">
            <div className="profile-stat-icon profile-stat-icon--total">
              <FileText size={21} />
            </div>
            <div>
              <span>Total Reports</span>
              <strong>{myReports.length}</strong>
            </div>
          </div>

          <div className="profile-stat">
            <div className="profile-stat-icon profile-stat-icon--lost">
              <PackageSearch size={21} />
            </div>
            <div>
              <span>Lost Items</span>
              <strong>{lostCount}</strong>
            </div>
          </div>

          <div className="profile-stat">
            <div className="profile-stat-icon profile-stat-icon--found">
              <PackageCheck size={21} />
            </div>
            <div>
              <span>Found Items</span>
              <strong>{foundCount}</strong>
            </div>
          </div>

          <div className="profile-stat">
            <div className="profile-stat-icon profile-stat-icon--resolved">
              <CheckCircle size={21} />
            </div>
            <div>
              <span>Resolved</span>
              <strong>{resolvedCount}</strong>
            </div>
          </div>
        </div>

        <div className="profile-reports-header">
          <div>
            <h2>My Reports</h2>
            <p>All the lost and found items you have submitted.</p>
          </div>

          <div className="profile-actions">
            <Link to="/report-lost" className="btn btn--ghost">
              <Plus size={17} />
              Report Lost
            </Link>
            <Link to="/report-found" className="btn btn--primary">
              <Plus size={17} />
              Report Found
            </Link>
          </div>
        </div>

        {myReports.length > 0 ? (
          <div className="profile-reports-grid">
            {myReports.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="profile-empty">
            <div className="profile-empty-icon">
              <UserRound size={30} />
            </div>
            <h3>No reports yet</h3>
            <p>
              You haven't submitted any lost or found reports.
              Start by reporting an item.
            </p>
            <Link to="/report-lost" className="btn btn--primary">
              <Plus size={18} />
              Create Your First Report
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export default Profile;
