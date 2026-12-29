import { ClipboardList, MapPin, MessageCircle } from "lucide-react";
import "./ReportLayout.css";

const CONTENT = {
  lost: {
    eyebrow: "Lost item",
    heading: "Lost something? Let's help you find it.",
    points: [
      { icon: ClipboardList, text: "Add clear details and a photo" },
      { icon: MapPin, text: "Tell us where and when you lost it" },
      { icon: MessageCircle, text: "Get contacted by the person who found it" },
    ],
  },
  found: {
    eyebrow: "Found item",
    heading: "Found something? Help it reach its owner.",
    points: [
      { icon: ClipboardList, text: "Describe it, but keep one detail private" },
      { icon: MapPin, text: "Tell us where and when you found it" },
      { icon: MessageCircle, text: "Verify the owner before handing it over" },
    ],
  },
};

// Split layout: brand panel on the left, form on the right
function ReportLayout({ type, title, subtitle, children }) {
  const content = CONTENT[type];

  return (
    <div className="report-page">
      <aside className="report-panel">
        <div className="report-panel__inner">
          <p className="report-panel__eyebrow">{content.eyebrow}</p>
          <h2>{content.heading}</h2>
          <ul>
            {content.points.map((point) => {
              const Icon = point.icon;
              return (
                <li key={point.text}>
                  <span className="report-panel__icon">
                    <Icon size={18} />
                  </span>
                  <span>{point.text}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </aside>

      <section className="report-side">
        <div className="report-box">
          <h1>{title}</h1>
          <p className="report-box__sub">{subtitle}</p>
          {children}
        </div>
      </section>
    </div>
  );
}

export default ReportLayout;