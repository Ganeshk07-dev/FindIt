import { Search, ShieldCheck, CheckCircle2 } from "lucide-react";
import "./AuthLayout.css";

const POINTS = [
  { icon: Search, text: "Search lost and found reports in seconds" },
  { icon: ShieldCheck, text: "Verify owners before handing items over" },
  { icon: CheckCircle2, text: "Mark reports resolved when items are reunited" },
];

// Shared layout for Login and Sign Up: dark info panel + form side
function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="auth-page">
      <aside className="auth-panel">
        <p className="auth-panel__eyebrow">FindIt</p>
        <h2>Get your things back. Help others get theirs.</h2>
        <ul>
          {POINTS.map((point) => {
            const Icon = point.icon;
            return (
              <li key={point.text}>
                <span className="auth-panel__icon">
                  <Icon size={18} />
                </span>
                <span>{point.text}</span>
              </li>
            );
          })}
        </ul>
      </aside>

      <section className="auth-side">
        <div className="auth-box">
          <h1>{title}</h1>
          <p className="auth-box__sub">{subtitle}</p>
          {children}
        </div>
      </section>
    </div>
  );
}

export default AuthLayout;