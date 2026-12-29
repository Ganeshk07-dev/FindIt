import { NavLink } from "react-router-dom";
import { Home, Search, PackageSearch, PackageCheck } from "lucide-react";

const links = [
  { label: "Home", path: "/", icon: Home },
  { label: "Browse Items", path: "/browse", icon: Search },
  { label: "Report Lost", path: "/report-lost", icon: PackageSearch },
  { label: "Report Found", path: "/report-found", icon: PackageCheck },
];

function NavLinks({ variant = "desktop", onNavigate }) {
  return (
    <ul className={`nav-links nav-links--${variant}`}>
      {links.map((link) => {
        const Icon = link.icon;

        return (
          <li key={link.path}>
            <NavLink
              to={link.path}
              end={link.path === "/"}
              onClick={onNavigate}
              className={({ isActive }) =>
                isActive ? "nav-link nav-link--active" : "nav-link"
              }
            >
              <Icon size={18} />
              <span>{link.label}</span>
            </NavLink>
          </li>
        );
      })}
    </ul>
  );
}

export default NavLinks;