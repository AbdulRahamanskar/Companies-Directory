import React from "react";

export default function Filters({
  filters,
  setFilters,
  locations,
  industries,
  onSortChange,
}) {
  return (
    <div className="flex flex-wrap gap-3 mb-4 items-center">
      <input
        aria-label="Search company name"
        value={filters.search}
        onChange={(e) =>
          setFilters((f) => ({ ...f, search: e.target.value, page: 1 }))
        }
        placeholder="Search company name..."
        className="px-3 py-2 border rounded shadow-sm w-full sm:w-60"
      />
      <select
        value={filters.location}
        onChange={(e) =>
          setFilters((f) => ({ ...f, location: e.target.value, page: 1 }))
        }
        className="px-3 py-2 border rounded">
        <option value="">All locations</option>
        {locations.map((l) => (
          <option key={l} value={l}>
            {l}
          </option>
        ))}
      </select>
      <select
        value={filters.industry}
        onChange={(e) =>
          setFilters((f) => ({ ...f, industry: e.target.value, page: 1 }))
        }
        className="px-3 py-2 border rounded">
        <option value="">All industries</option>
        {industries.map((i) => (
          <option key={i} value={i}>
            {i}
          </option>
        ))}
      </select>
      <select
        value={filters.sort}
        onChange={(e) => onSortChange(e.target.value)}
        className="px-3 py-2 border rounded">
        <option value="name_asc">Name A → Z</option>
        <option value="name_desc">Name Z → A</option>
        <option value="founded_desc">Newest</option>
      </select>
    </div>
  );
}
