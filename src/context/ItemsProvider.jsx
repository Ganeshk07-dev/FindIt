import { useState, useEffect } from "react";
import ItemsContext from "./itemsContext";
import sampleItems from "../data/sampleItems";

const STORAGE_KEY = "findit_items";

// Runs once on first render: use saved items if they exist, else sample data
function loadItems() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (error) {
    console.error("Could not read saved items:", error);
  }
  return sampleItems;
}

function ItemsProvider({ children }) {
  const [items, setItems] = useState(loadItems);

  // Save to localStorage whenever items change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.error("Could not save items:", error);
    }
  }, [items]);

  const addItem = (data) => {
    const newItem = {
      ...data,
      id: Date.now().toString(),
      status: "open",
      createdAt: new Date().toISOString(),
    };
    setItems((prev) => [newItem, ...prev]);
    return newItem;
  };

  const getItemById = (id) => items.find((item) => item.id === id);

  const markResolved = (id) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: "resolved" } : item))
    );
  };

  const deleteItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const resetItems = () => setItems(sampleItems);

  const value = { items, addItem, getItemById, markResolved, deleteItem, resetItems };

  return <ItemsContext.Provider value={value}>{children}</ItemsContext.Provider>;
}

export default ItemsProvider;