import { useState } from "react";
import { Link, useParams } from "react-router";
import { ArrowLeft, Bookmark, BookmarkCheck, Calendar, CircleCheck, Clock, MapPin, ShieldCheck } from "lucide-react";
import { formatDate, formatSalary, splitTags } from "../utils/formatters";
import { useJob } from "../hooks/useJobs";
import { useSavedJobs } from "../hooks/useLocalStorage";
import ApplyButton from "../components/ApplyButton";
import ErrorState from "../components/ErrorState";
import SkeletonCard from "../components/SkeletonCard";
import NotFoundPage from "./NotFoundPage";
import Toast from "../components/Toast";

const PAGE_STYLE = { paddingTop: 24, paddingBottom: 32 };

function JobPage() {
  const { id } = useParams();
  const { job, loading, error, reload } = useJob(id);
  const { isSaved, toggleSaved } = useSavedJobs();
  const [appliedJobId, setAppliedJobId] = useState(null);

  if (loading) {
    return <main className="container" style={PAGE_STYLE}><SkeletonCard /></main>;
  }
  if (error?.status === 404)
    return (
      <>
        <Toast message="This job is not availaable" type="error"/>
        <NotFoundPage title="This Job wandered off"
        message="This role may have been filled. Let's get you back to great opportunities."/>
      </>
    )
  if (error || !job) {
    return (
      <>
        <Toast message="Couldn't load this job" type="error"/>
        <main className="container" style={PAGE_STYLE}>
          <ErrorState title="Couldn't load this job" onRetry={reload} />
        </main>
      </>
    );
  }

  const { visible, extra } = splitTags(job.tags);
  const requirements = job.requirements ?? [];
  const isClicked = appliedJobId === job.id;
  const saved = isSaved(job.id);

  return (
    <>
      <main className="container" style={PAGE_STYLE}>
        <Link className="back-link" to="/"><ArrowLeft className="icon" aria-hidden="true" /> Back to jobs</Link>

        <div className="detail">
          <article className="detail__main">
            <div className="detail__head">
              <div className="detail__logo" aria-hidden="true">{job.company?.charAt(0)}</div>
              <div>
                <div className="detail__title-row">
                  <h1 className="detail__title">{job.title}</h1>
                  {job.remote && <span className="badge-remote">Remote</span>}
                </div>
                <p className="detail__company">{job.company} · {job.location} · {job.type}</p>
                <ul className="detail__meta">
                  <li><MapPin className="icon" aria-hidden="true" />{job.location}</li>
                  <li><Clock className="icon" aria-hidden="true" />{job.type}</li>
                  <li><Calendar className="icon" aria-hidden="true" />{formatDate(job.postedAt)}</li>
                </ul>
                <ul className="tags" aria-label="Skills">
                  {visible.map((tag) => (
                    <li className="tag" key={tag}>{tag}</li>
                  ))}
                  {extra > 0 && <li className="tag tag--more">+{extra}</li>}
                </ul>
              </div>
            </div>

            <hr className="divider"/>

            <section className="detail__section">
              <h2>About the role</h2>
              <p>{job.description}</p>
            </section>

            <section className="detail__section">
              <h2>Requirements</h2>
              <ul className="req-list">
                {requirements.map((requirement) => (
                  <li key={requirement}>{requirement}</li>
                  ))}
              </ul>
            </section>

            {isClicked &&
              <div className="applied-note" role="status">
                <CircleCheck className="icon" aria-hidden="true" />
                <div>
                  <strong>You applied today</strong>
                  <span>Application received — the team typically replies within 5 days.</span>
                </div>
              </div>
            }
          </article>

          <aside className="summary" aria-label="Job summary">
            <div>
              <p className="summary__label">Salary range</p>
              <p className="summary__salary">{formatSalary(job.salaryMin, job.salaryMax)}</p>
              <p className="summary__extra">+ equity · annual bonus</p>
            </div>
            <dl className="summary__facts">
              <div><dt>Job type</dt><dd>{job.type}</dd></div>
              <div><dt>Location</dt><dd>{job.remote ? `${job.location} · Remote ok` : job.location}</dd></div>
              <div><dt>Posted</dt><dd>{formatDate(job.postedAt)}</dd></div>
            </dl>
            <hr/>
            <ApplyButton onClick={() => setAppliedJobId(job.id)} disabled={isClicked}/>
            <button
              className="btn btn--block btn--outline"
              type="button"
              aria-pressed={saved}
              onClick={() => toggleSaved(job.id)}
            >
              {saved
                ? <BookmarkCheck className="icon" aria-hidden="true" />
                : <Bookmark className="icon" aria-hidden="true" />}
              {saved ? ' Saved' : ' Save job'}
            </button>
            <p className="summary__trust"><ShieldCheck className="icon" aria-hidden="true" /> Verified employer · responds fast</p>
          </aside>
        </div>
      </main>
    </>
  )
}

export default JobPage;
