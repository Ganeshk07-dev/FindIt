import { Link, useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Tag,
  User,
  Mail,
  Phone,
  CheckCircle2,
  Trash2,
  SearchX,
} from "lucide-react";
import useItems from "../hooks/useItems";
import { formatDate } from "../components/ItemCard";
import "./ItemDetails.css";
import useAuth from "../hooks/useAuth";

function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getItemById, markResolved, deleteItem } = useItems();
  const { user } = useAuth();
  const item = getItemById(id);
  const isOwner = Boolean(user && item && item.ownerId === user.id);

  if (!item) {
    return (
      <div className="container page">
        <div className="empty-state">
          <SearchX size={40} />
          <h3>Item not found</h3>
          <p>This report may have been deleted.</p>
          <Link to="/browse" className="btn btn--primary">
            Back to Browse
          </Link>
        </div>
      </div>
    );
  }

  const handleDelete = () => {
    if (window.confirm("Delete this report? This cannot be undone.")) {
      deleteItem(item.id);
      navigate("/browse");
    }
  };

  return (
    <div className="container page">
      <Link to="/browse" className="back-link">
        <ArrowLeft size={18} />
        <span>Back to Browse</span>
      </Link>

      <div className="details">
        <article className="details__main">
          {item.image && (
            <img src={item.image} alt={item.title} className="details__image" />
          )}

          <div className="details__badges">
            <span className={`badge badge--${item.type}`}>
              {item.type === "lost" ? "Lost" : "Found"}
            </span>
            {item.status === "resolved" && (
              <span className="badge badge--resolved">Resolved</span>
            )}
          </div>

          <h1 className="details__title">{item.title}</h1>
          <p className="details__desc">{item.description}</p>

          <ul className="details__info">
            <li>
              <Tag size={18} />
              <span>{item.category}</span>
            </li>
            <li>
              <MapPin size={18} />
              <span>{item.location}</span>
            </li>
            <li>
              <Calendar size={18} />
              <span>
                {item.type === "lost" ? "Lost on " : "Found on "}
                {formatDate(item.date)}
              </span>
            </li>
          </ul>
        </article>

        <aside className="details__side">
          <h2>Contact details</h2>
          <ul className="details__contact">
            <li>
              <User size={18} />
              <span>{item.contactName}</span>
            </li>
            <li>
              <Mail size={18} />
              <a href={`mailto:${item.contactEmail}`}>{item.contactEmail}</a>
            </li>
            {item.contactPhone && (
              <li>
                <Phone size={18} />
                <a href={`tel:${item.contactPhone}`}>{item.contactPhone}</a>
              </li>
            )}
          </ul>

                    {isOwner ? (
            <div className="details__actions">
              {item.status === "open" && (
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => markResolved(item.id)}
                >
                  <CheckCircle2 size={18} />
                  <span>Mark as resolved</span>
                </button>
              )}
              <button type="button" className="btn btn--danger" onClick={handleDelete}>
                <Trash2 size={18} />
                <span>Delete report</span>
              </button>
            </div>
          ) : (
            <p className="details__note">Only the person who posted this report can manage it.</p>
          )}
        </aside>
      </div>
    </div>
  );
}

export default ItemDetails;