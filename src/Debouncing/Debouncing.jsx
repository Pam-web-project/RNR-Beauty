import React, { useEffect, useState } from "react";

const sampleProducts = [
  { id: 1, name: "iphone" },
  { id: 2, name: "poco" },
  { id: 3, name: "samsung" },
  { id: 4, name: "vivo" },
  { id: 5, name: "redmi" },
  { id: 6, name: "google" },
];
const Debouncing = () => {
  const [search, setSearch] = useState("");

  const [debounce, setDebounce] = useState("");

  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounce(search);
    }, 2000);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    const result = sampleProducts.filter((item) =>
      item.name.toLowerCase().includes(debounce.toLowerCase())
    );
    setFiltered(result);
  }, [debounce]);

  return (
    <div>
      <h1>debounce product search</h1>
      <input
        className="border-2"
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filtered.map((product) => {
          return <li key={product.id}>{product.name}</li>;
        })}
      </ul>

      {filtered.length === 0 && debounce && (
        <p>no value found for "{debounce}"</p>
      )}
    </div>
  );
};

export default Debouncing;
