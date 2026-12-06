import { X } from "lucide-react";
import { ANY_LOCATION } from "../utils/constants";
import { formatSalary } from "../utils/formatters";

// clearOne(key, value) — value is only passed for "types" (the type to remove).
function ActiveFilters({ filters, clearOne, onClear }) {
  const { query, types = [], location, remoteOnly, minSalary } = filters
  const hasLocation = location && location !== ANY_LOCATION
  const hasActive = query || types.length > 0 || hasLocation || remoteOnly || minSalary > 0

  if (!hasActive) return null

  return (
    <>
      <ul className="chips" aria-label="Active filters">
        {query && (
          <li className="chip">{query}
            <button className="chip__x"
              type="button"
              aria-label={`Remove ${query} filter`}
              onClick={() => clearOne('query')}
            >
            <X className="icon" aria-hidden="true" /></button>
          </li>
        )}

        {types.map((type) => (
          <li className="chip" key={type}>{type}
            <button className="chip__x"
              type="button"
              aria-label={`Remove ${type} filter`}
              onClick={() => clearOne('types', type)}
            >
            <X className="icon" aria-hidden="true" /></button>
          </li>
        ))}

        {hasLocation && (
          <li className="chip">{location}
            <button className="chip__x"
              type="button"
              aria-label={`Remove ${location} filter`}
              onClick={() => clearOne('location')}
            >
            <X className="icon" aria-hidden="true" /></button>
          </li>
        )}

        {remoteOnly && (
          <li className="chip">Remote only
            <button className="chip__x"
              type="button"
              aria-label="Remove Remote only filter"
              onClick={() => clearOne('remoteOnly')}
            >
            <X className="icon" aria-hidden="true" /></button>
          </li>
        )}

        {minSalary > 0 &&(
          <li className="chip">{formatSalary(minSalary)}
            <button className="chip__x"
              type="button"
              aria-label={`Remove ${formatSalary(minSalary)} salary filter`}
              onClick={() => clearOne('minSalary')}
            >
            <X className="icon" aria-hidden="true" /></button>
          </li>
        )}

        <li><button className="link-btn"
          type="button"
          onClick={() => onClear()}>Clear all</button></li>
        </ul>
    </>
  )
}

export default ActiveFilters;
