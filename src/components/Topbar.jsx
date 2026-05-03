import { useState } from "react";
import { searchApplications } from "../services/api";

export default function Topbar({ setData }) {
  const [query, setQuery] = useState("");

  const handleSearch = async () => {
    const res = await searchApplications(query);
    setData(res.data);
  };

  const toggleTheme = () => {
    const isLight = document.body.classList.toggle("light");
    localStorage.setItem("theme", isLight ? "light" : "dark");
  };

  return (
    <div className="flex justify-between p-4 bg-gray-800 text-white">
      <div className="flex gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search..."
          className="bg-gray-700 p-2 rounded"
        />
        <button onClick={handleSearch} className="bg-purple-600 px-3 rounded">
          Search
        </button>
      </div>

      <button onClick={toggleTheme}>🌙 / ☀️</button>
    </div>
  );
}