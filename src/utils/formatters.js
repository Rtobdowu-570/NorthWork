// $150000 -> "$150k"
const toK = (n) => `$${Math.round(n / 1000)}k`;

export function formatSalary(min, max) {
  if (min && max) return `${toK(min)} to ${toK(max)}`;
  if (min) return `${toK(min)}+`;
  if (max) return `Up to ${toK(max)}`;
  return 'salary not listed';
}

// format date
export function formatDate(dateString) {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return '';
  const days = Math.floor((Date.now() - date) / 86400000);
  if (days <= 0) return "today";
  if (days === 1) return "1 day ago";
  if (days < 7) return `${days} days ago`;
  const weeks = Math.floor(days / 7);
  if (weeks < 5) return weeks === 1 ? '1 week ago' : `${weeks} weeks ago`;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

// location
export function formatLocation(job) {
  return job.remote ? `Remote - ${job.location}` : job.location;
}

// tag
export function splitTags(tags = [], max = 3) {
  return { visible: tags.slice(0, max), extra: Math.max(0, tags.length - max) };
}
