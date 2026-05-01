import { useState, useMemo, useEffect } from "react";
import catalogData from "./data.json";
import { groupByCategory, Topbar, HomeScreen, DetailScreen } from "./car.js";
import "./index.css";

export default function App() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [theme, setTheme] = useState("light");

  const grouped = useMemo(() => groupByCategory(catalogData), []);
  const allItems = useMemo(() => Object.values(grouped).flat(), [grouped]);
  const totalItems = catalogData.length;
  const totalProps = catalogData.reduce((s, i) => s + i.itemprops.length, 0);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
  };

  return (
    <div className="app-shell">
      <Topbar
        selectedItem={selectedItem}
        onBack={() => setSelectedItem(null)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <main className="page">
        {!selectedItem ? (
          <HomeScreen
            grouped={grouped}
            totalItems={totalItems}
            totalProps={totalProps}
            onOpen={setSelectedItem}
          />
        ) : (
          <DetailScreen
            item={selectedItem}
            onBack={() => setSelectedItem(null)}
          />
        )}
      </main>
    </div>
  );
}
