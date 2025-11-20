"use client";
import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [q, setQ] = useState("");
  return (
    <div className="flex w-full max-w-md gap-2">
      <input
        className="flex-1 border rounded px-3 py-2"
        placeholder="Search foods..."
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <button className="rounded bg-black text-white px-3 py-2" onClick={() => onSearch?.(q)}>Search</button>
    </div>
  );
}