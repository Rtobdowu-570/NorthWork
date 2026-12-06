import { ChevronDown, Globe } from "lucide-react";
import {JOB_TYPES, SALARY_OPTIONS} from  '../utils/constants.js'

function FilterPanel({ filters, onChange, selectedFilter = [], onClear, locationOptions = [], typeTotal = {} }) {
  const selectedTypes = filters.types ?? []

  const toggleType = (jobType, checked) => {
    const next = checked
      ? [...selectedTypes, jobType]
      : selectedTypes.filter((t) => t !== jobType)
    onChange('types', next)
  }

  return (
    <>
    <div className="sidebar">
      <aside className="filters" aria-label="Filters">
        <div className="filters__head"><h2>Filters</h2><span className="count">{selectedFilter.length} active</span></div>
          <fieldset className="group">
            <legend>Job type</legend>
            {JOB_TYPES.map((jobType) => (
              <label className="check" key={jobType}>
                <input
                  type="checkbox"
                  checked={selectedTypes.includes(jobType)}
                  onChange={(e) => toggleType(jobType, e.target.checked)}
                />
                {jobType}
                <span className="check__count">{typeTotal[jobType] ?? 0}</span>
              </label>
            ))}
          </fieldset>
           <hr />
           <div className="group">
             <h3>Location</h3>
             <div className="select">
               <select
                     aria-label="Location"
                     value={filters.location}
                     onChange={(e) => onChange("location", e.target.value)}
                   >
                     {locationOptions.map((location) => (
                       <option key={location} value={location}>
                         {location}
                       </option>
                     ))}
                   </select>
               <ChevronDown className="icon" aria-hidden="true" />
             </div>
             <label className="switch">
              <span className="switch__label">
                <Globe className="icon" aria-hidden="true" />Remote only</span>
              <input type="checkbox"
                role="switch"
                checked={filters.remoteOnly}
                onChange={(e) => onChange('remoteOnly', e.target.checked) }
              />
             </label>
           </div>
           <hr />
           <div className="group">
             <h3>Min salary</h3>
            <div className="pills">
              {SALARY_OPTIONS.map((salaryOption) => (
                <button className="pill"
                  type="button"
                  key={salaryOption.value}
                  aria-pressed={filters.minSalary === salaryOption.value}
                  onClick={() => onChange('minSalary', salaryOption.value)}
                >{salaryOption.label}</button>
             ))}
            </div>
           </div>
           <hr/>
          <button className="link-btn" type="button"
            onClick={() => onClear()}
          >Clear all filters</button>
         </aside>
       </div>
    </>
  )
}

export default FilterPanel;
