import { Link } from "react-router-dom";
import {
  PackageSearch,
  PackageCheck,
  Search,
  ClipboardList,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import ItemCard from "../components/ItemCard";
import useItems from "../hooks/useItems";
import "./Home.css";

const STEPS = [
  {
    icon: ClipboardList,
    title: "Report",
    text: "Post what you lost or found with a description, location and photo.",
  },
  {
    icon: Search,
    title: "Search",
    text: "Browse and filter reports to spot a match quickly.",
  },
  {
    icon: CheckCircle2,
    title: "Reunite",
    text: "Contact the poster, verify the details and mark the report as resolved.",
  },
];

function Home() {
  const { items } = useItems();

  const lostCount = items.filter((i) => i.type === "lost" && i.status === "open").length;
  const foundCount = items.filter((i) => i.type === "found" && i.status === "open").length;
  const resolvedCount = items.filter((i) => i.status === "resolved").length;

  const recentItems = [...items]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero__inner">
          <span className="hero__pill">Smart Lost &amp; Found Platform</span>
          <h1 className="hero__title">
            Lost something?
            <br />
            <span>Found something?</span>
          </h1>
          <p className="hero__text">
            FindIt connects people with their belongings. Report, search and
            reunite items in your community.
          </p>

          <div className="hero__actions">
            <Link to="/report-lost" className="btn btn--primary btn--lg">
              <PackageSearch size={18} />
              <span>I lost something</span>
            </Link>
            <Link to="/report-found" className="btn btn--outline btn--lg">
              <PackageCheck size={18} />
              <span>I found something</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="container stats">
        <div className="stat">
          <strong>{lostCount}</strong>
          <span>Open lost reports</span>
        </div>
        <div className="stat">
          <strong>{foundCount}</strong>
          <span>Open found reports</span>
        </div>
        <div className="stat">
          <strong>{resolvedCount}</strong>
          <span>Items reunited</span>
        </div>
      </section>

      {/* How it works */}
      <section className="container section">
        <p className="section__eyebrow">Simple process</p>
        <h2 className="section__title">How it works</h2>
        <div className="steps">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <div className="step" key={step.title}>
                <span className="step__number">0{index + 1}</span>
                <span className="step__icon">
                  <Icon size={22} />
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent items */}
      <section className="container section">
        <div className="section__head">
          <div>
            <p className="section__eyebrow">Latest activity</p>
            <h2 className="section__title">Recent reports</h2>
          </div>
          <Link to="/browse" className="section__link">
            <span>View all</span>
            <ArrowRight size={16} />
          </Link>
        </div>
        <div className="items-grid">
          {recentItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section className="container section">
        <div className="cta">
          <h2>Help someone get their day back</h2>
          <p>Found an item? Post it in under two minutes.</p>
          <Link to="/report-found" className="btn btn--primary btn--lg">
            Report a found item
          </Link>
        </div>
      </section>
    </>
  );
}

export default Home;