import { useState } from "react";
import { Search, SearchX } from "lucide-react";
import PageHeader from "../components/PageHeader";
import ItemCard from "../components/ItemCard";
import useItems from "../hooks/useItems";
import { CATEGORIES } from "../data/constants";
import "./BrowseItems.css";

const TYPE_TABS = [
  { value: "all", label: "All" },
  { value: "lost", label: "Lost" },
  { value: "found", label: "Found" },
];

function BrowseItems() {
  const { items } = useItems();

  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("newest");

  const query = search.trim().toLowerCase();

  const filteredItems = items
    .filter((item) => type === "all" || item.type === type)
    .filter((item) => category === "all" || item.category === category)
    .filter(
      (item) =>
        !query ||
        [item.title, item.description, item.location]
          .join(" ")
          .toLowerCase()
          .includes(query)
    )
    .sort((a, b) =>
      sort === "newest"
        ? new Date(b.createdAt) - new Date(a.createdAt)
        : new Date(a.createdAt) - new Date(b.createdAt)
    );

  const clearFilters = () => {
    setSearch("");
    setType("all");
    setCategory("all");
    setSort("newest");
  };

  return (
    <div className="container page">
      <PageHeader
        title="Browse Items"
        subtitle="Search through lost and found reports."
      />

      <div className="filters">
        <div className="filters__search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by title, description or location"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search items"
          />
        </div>

        <div className="filters__tabs" role="group" aria-label="Filter by type">
          {TYPE_TABS.map((tab) => (
            <button
              key={tab.value}
              type="button"
              className={type === tab.value ? "tab tab--active" : "tab"}
              onClick={() => setType(tab.value)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Filter by category"
        >
          <option value="all">All categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          aria-label="Sort items"
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>

      <p className="results-count">
        Showing {filteredItems.length} of {items.length} items
      </p>

      {filteredItems.length > 0 ? (
        <div className="items-grid">
          {filteredItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <SearchX size={40} />
          <h3>No items found</h3>
          <p>Try a different keyword or clear your filters.</p>
          <button type="button" className="btn btn--primary" onClick={clearFilters}>
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}

export default BrowseItems;