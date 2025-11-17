import React, { useMemo, useState } from "react";
import useFetch from "./hooks/useFetch";
import Filters from "./components/Filters";
import CompanyCard from "./components/CompanyCard";
import Pagination from "./components/Pagination";

export default function App() {
  const { data, loading, error, retry } = useFetch("/companies.json");
  const [filters, setFilters] = useState({
    search: "",
    location: "",
    industry: "",
    sort: "name_asc",
    page: 1,
    perPage: 9,
  });

  const locations = useMemo(
    () => [...new Set((data || []).map((c) => c.location))].sort(),
    [data]
  );
  const industries = useMemo(
    () => [...new Set((data || []).map((c) => c.industry))].sort(),
    [data]
  );

  const filtered = useMemo(() => {
    if (!data) return [];
    let arr = data.filter(
      (c) =>
        c.name.toLowerCase().includes(filters.search.toLowerCase()) &&
        (filters.location ? c.location === filters.location : true) &&
        (filters.industry ? c.industry === filters.industry : true)
    );
    if (filters.sort === "name_asc")
      arr.sort((a, b) => a.name.localeCompare(b.name));
    if (filters.sort === "name_desc")
      arr.sort((a, b) => b.name.localeCompare(a.name));
    if (filters.sort === "founded_desc")
      arr.sort((a, b) => b.founded - a.founded);
    return arr;
  }, [data, filters]);

  const total = filtered.length;
  const start = (filters.page - 1) * filters.perPage;
  const paginated = filtered.slice(start, start + filters.perPage);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <header className="mb-6">
        <h1 className="text-3xl font-semibold">Companies Directory</h1>
        <p className="text-sm text-gray-600">
          React + Vite + Tailwind sample project
        </p>
      </header>

      <main>
        <Filters
          filters={filters}
          setFilters={setFilters}
          locations={locations}
          industries={industries}
          onSortChange={(sort) => setFilters((f) => ({ ...f, sort, page: 1 }))}
        />

        {loading && <div className="p-6">Loading companies...</div>}
        {error && (
          <div className="p-6 text-red-700">
            <div>Error: {error}</div>
            <button
              onClick={retry}
              className="mt-3 px-3 py-2 bg-red-600 text-white rounded">
              Retry
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            {paginated.length === 0 ? (
              <div className="p-6 text-gray-600">
                No companies match your filters.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {paginated.map((c) => (
                  <CompanyCard key={c.id} company={c} />
                ))}
              </div>
            )}

            <Pagination
              page={filters.page}
              perPage={filters.perPage}
              total={total}
              onPageChange={(p) => setFilters((f) => ({ ...f, page: p }))}
              onPerPageChange={(n) =>
                setFilters((f) => ({ ...f, perPage: n, page: 1 }))
              }
            />
          </>
        )}
      </main>

      <footer className="mt-8 text-sm text-gray-500">
        <div>
          Generated sample project — edit companies.json to add more entries.
        </div>
      </footer>
    </div>
  );
}
