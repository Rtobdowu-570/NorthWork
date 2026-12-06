import { Bookmark, ChevronDown } from "lucide-react";
import { SORT_OPTIONS } from "../utils/constants";

export default function Results({ jobTotal = 0, updatedTime, sort, onSortChange, savedOnly = false, onToggleSaved }) {
  return (
    <>
      <div className="results__bar">
        <p className="results__count" aria-live="polite">
          <strong>{jobTotal === 1 ? '1 job found' : `${jobTotal} jobs found`}</strong>
          {updatedTime != null && ` · updated ${updatedTime} min ago`}
        </p>
        <div className="results__tools">
          <div className="select">
            <select aria-label="Sort by" value={sort} onChange={(e) => onSortChange(e.target.value)}>
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
            <ChevronDown className="icon" aria-hidden="true" />
          </div>
          <button
            className="saved-toggle"
            type="button"
            aria-pressed={savedOnly}
            onClick={() => onToggleSaved(!savedOnly)}
          >
            <Bookmark className="icon" aria-hidden="true" /> Saved only <span className="saved-toggle__track"><i></i></span>
          </button>
        </div>
      </div>
    </>
  )
}
