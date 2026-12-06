import { useState } from "react";
import { SearchX } from "lucide-react";
import { useDebounce } from "../hooks/useDebounce";
import { useJobs } from "../hooks/useJobs";
import { useSavedJobs } from "../hooks/useLocalStorage";
import { filterJobs } from "../utils/filterJobs";
import { ANY_LOCATION, DEFAULT_FILTERS, SEARCH_DEBOUNCE_MS } from "../utils/constants";
import SearchBar from "../components/SearchBar";
import ActiveFilters from "../components/ActiveFilters";
import FilterPanel from "../components/FilterPanel";
import Results from "../components/Results";
import JobList from "../components/JobList";
import SkeletonCard from "../components/SkeletonCard";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";

const PAGE_SIZE = 5;

export default function HomePage() {
  const { jobs, loading, error, reload } = useJobs();
  const { savedIds } = useSavedJobs();

  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const debouncedQuery = useDebounce(filters.query, SEARCH_DEBOUNCE_MS);

  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const changeFilters = (update) => {
    setFilters(update);
    setVisibleCount(PAGE_SIZE);
  };

  const updateFilter = (key, value) => changeFilters((prev) => ({ ...prev, [key]: value }));

  const clearOne = (key, value) =>
    changeFilters((prev) => ({
      ...prev,
      [key]: key === "types" ? prev.types.filter((t) => t !== value) : DEFAULT_FILTERS[key],
    }));

  const clearAll = () => changeFilters(DEFAULT_FILTERS);

  const filteredJobs = filterJobs(jobs, { ...filters, query: debouncedQuery }, savedIds);
  const visibleJobs = filteredJobs.slice(0, visibleCount);
  const hasMore = filteredJobs.length > visibleCount;
  const locationOptions = [ANY_LOCATION, ...new Set(jobs.map((job) => job.location))];
  const typeTotal = jobs.reduce((totals, job) => {
    totals[job.type] = (totals[job.type] ?? 0) + 1;
    return totals;
  }, {});

  const activeFilters = [
    filters.query && "query",
    ...filters.types,
    filters.location !== ANY_LOCATION && "location",
    filters.remoteOnly && "remoteOnly",
    filters.minSalary > 0 && "minSalary",
  ].filter(Boolean);

  let content;
  if (loading) {
    content = (
      <>
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </>
    );
  } else if (error) {
    content = <ErrorState onRetry={reload} />;
  } else if (filteredJobs.length === 0) {
    content = (
      <EmptyState
        icon={SearchX}
        title="No jobs match your filters"
        message="Try removing a filter or searching for something else."
        actionLabel="Clear all filters"
        onAction={clearAll}
      />
    );
  } else {
    content = (
      <>
        <JobList jobs={visibleJobs} />
        {hasMore && (
          <div className="load-more">
            <button className="btn" type="button" onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}>
              Load more jobs
            </button>
          </div>
        )}
      </>
    );
  }

  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>Find work that works for you</h1>
          <p>
            {loading || error
              ? "Curated roles from friendly teams hiring now."
              : `${jobs.length} curated roles from friendly teams hiring now.`}
          </p>
          <SearchBar value={filters.query} onChange={(value) => updateFilter("query", value)} />
          <ActiveFilters filters={filters} clearOne={clearOne} onClear={clearAll} />
        </div>
      </section>
      <main className="container layout">
        <FilterPanel
          filters={filters}
          selectedFilter={activeFilters}
          locationOptions={locationOptions}
          typeTotal={typeTotal}
          onChange={updateFilter}
          onClear={clearAll}
        />
        <section className="results" aria-label="Results">
          <Results
            jobTotal={loading ? 0 : filteredJobs.length}
            sort={filters.sort}
            onSortChange={(value) => updateFilter("sort", value)}
            savedOnly={filters.savedOnly}
            onToggleSaved={(value) => updateFilter("savedOnly", value)}
          />
          {content}
        </section>
      </main>
    </>
  );
}
