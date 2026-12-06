import { Link } from "react-router";
import { ArrowLeft, Compass } from "lucide-react";

function NotFoundPage({title = '', message= ''}) {
  return (
    <main className="not-found">
        <div className="not-found__inner">
          <div className="not-found__icon" aria-hidden="true">
            <Compass className="icon" />
          </div>

          <p className="not-found__code">404</p>
        <h1 className="not-found__title">{title}</h1>
          <p className="not-found__text">
          {message}
          </p>

          <div className="not-found__actions">
            <Link className="btn btn--primary btn--lg" to="/">
              <ArrowLeft className="icon" aria-hidden="true" />
              Back to jobs
            </Link>
          </div>
        </div>
      </main>
  )
}

export default NotFoundPage;
