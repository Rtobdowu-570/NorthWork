import { ANY_LOCATION } from '../utils/constants.js';

const sorters = {
  newest: (a, b) => new Date(b.postedAt) - new Date(a.postedAt),
  'salary-desc': (a, b) => (b.salaryMax ?? 0) - (a.salaryMax ?? 0),
};

// savedIds: ids of saved jobs, only needed when filters.savedOnly is true.
export function filterJobs(jobs, filters, savedIds = []) {
  const searchQuery = (filters.query ?? '').trim().toLowerCase();
  const selectedTypes = filters.types ?? [];
  const location = filters.location ?? ANY_LOCATION;
  const remoteOnly = filters.remoteOnly ?? false;
  const minSalary = filters.minSalary ?? 0;
  const savedOnly = filters.savedOnly ?? false;
  const sortBy = sorters[filters.sort] ?? sorters.newest;

  const result = jobs.filter((job) => {
    const searchableText = [
      job.title,
      job.type,
      job.location,
      job.company,
      ...(job.tags ?? []),
    ];

    // filter by search
    const matchesSearch = searchableText.some((value) =>
      (value ?? '').toLowerCase().includes(searchQuery)
    );
    if (!matchesSearch) return false;

    // filter by job type
    if (selectedTypes.length > 0 && !selectedTypes.includes(job.type)) return false;

    // filter by location
    if (location !== ANY_LOCATION && job.location !== location) return false;

    // filter by remote
    if (remoteOnly && !job.remote) return false;

    // filter by minimum salary
    if (minSalary > 0 && (job.salaryMax ?? 0) < minSalary) return false;

    // filter by saved
    if (savedOnly && !savedIds.includes(job.id)) return false;

    return true;
  });

  return result.sort(sortBy);
}
