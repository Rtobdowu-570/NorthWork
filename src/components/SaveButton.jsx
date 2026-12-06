import { Bookmark, BookmarkCheck } from "lucide-react";
import { useSavedJobs } from "../hooks/useLocalStorage";

function SaveButton({ job }) {
  const { isSaved, toggleSaved } = useSavedJobs()
  const saved = isSaved(job.id)
  const Icon = saved ? BookmarkCheck : Bookmark

  return (
    <>
      <button className="save-btn"
        type="button"
        aria-pressed={saved}
        onClick={() => toggleSaved(job.id)}
        aria-label={`Save ${job.title} at ${job.company}`}>
        <Icon className="icon" aria-hidden="true" />
      </button>
    </>
  )
}

export default SaveButton;
