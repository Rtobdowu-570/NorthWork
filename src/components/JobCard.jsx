import { Link } from "react-router";
import { Banknote, Clock, MapPin } from "lucide-react";
import { formatSalary, formatDate, splitTags } from "../utils/formatters";
import SaveButton from "./SaveButton";

function JobCard({ job }) {
  const { visible, extra } = splitTags(job.tags);
  const jobUrl = `/jobs/${job.id}`;

 return(
  <article className="job-card">
    <div className="job-card__avatar avatar--primary" aria-hidden="true">{job.company?.charAt(0)}</div>
      <div className="job-card__body">
        <div className="job-card__top">
          <div>
            <div className="job-card__title-row">
              <h3 className="job-card__title"><Link to={jobUrl}>{job.title}</Link></h3>
                {job.remote && <span className="badge-remote">Remote</span>}
            </div>
            <p className="job-card__company">{job.company}</p>
         </div>
         <SaveButton job={job} />
            </div>
              <ul className="job-card__meta">
                <li><MapPin className="icon" aria-hidden="true" />{job.location}</li>
                <li><Clock className="icon" aria-hidden="true" />{job.type}</li>
                <li className="job-card__salary"><Banknote className="icon" aria-hidden="true" />{formatSalary(job.salaryMin, job.salaryMax)}</li>
              </ul>
              <ul className="tags">
                {visible.map((t) => <li key={t} className="tag">{t}</li>)}
                {extra > 0 && <li className="tag tag--more">+{extra}</li>}
              </ul>
          <div className="job-card__foot">
            <span className="job-card__posted">Posted {formatDate(job.postedAt)}</span>
            <Link className="job-card__link" to={jobUrl}>View details</Link>
          </div>
      </div>
   </article>
 )
}


export default JobCard;
