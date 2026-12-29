import { Link } from "react-router-dom";
import { MapPin, Calendar, Tag } from "lucide-react";
import "./ItemCard.css";

export function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function ItemCard({ item }) {
  return (
       <Link to={`/items/${item.id}`} className={`item-card item-card--${item.type}`}>

            {item.image && (
        <img src={item.image} alt={item.title} className="item-card__image" />
      )}
      <div className="item-card__top">
        <span className={`badge badge--${item.type}`}>
          {item.type === "lost" ? "Lost" : "Found"}
        </span>
        {item.status === "resolved" && (
          <span className="badge badge--resolved">Resolved</span>
        )}
      </div>

      <h3 className="item-card__title">{item.title}</h3>
      <p className="item-card__desc">{item.description}</p>

      <ul className="item-card__meta">
        <li>
          <Tag size={15} />
          <span>{item.category}</span>
        </li>
        <li>
          <MapPin size={15} />
          <span>{item.location}</span>
        </li>
        <li>
          <Calendar size={15} />
          <span>{formatDate(item.date)}</span>
        </li>
      </ul>
    </Link>
  );
}

export default ItemCard;