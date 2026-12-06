import { Link, NavLink } from "react-router";
import { Bookmark, Briefcase } from "lucide-react";

function Header({savedJobTotal = 0}) {
  return (
    <>
      <header className="header">
         <div className="container header__inner">
           <div className="header__left">
             <Link className="brand" to="/"><span className="brand__logo"><Briefcase className="icon" aria-hidden="true" /></span>Northwork</Link>
             <nav className="nav" aria-label="Main">
               <NavLink to="/" end>Jobs</NavLink>
               <Link to="/companies">Companies</Link>
               <Link to="/salaries">Salaries</Link>
             </nav>
           </div>
           <div className="header__right">
            <button className="btn btn--outline" type="button"><Bookmark className="icon" aria-hidden="true" /><Link to='/savedjobs'> Saved jobs </Link><span className="count">{savedJobTotal}</span></button>
             <button className="btn btn--primary" type="button">Post a job</button>
           </div>
         </div>
       </header>
    </>
)
}

export default Header;
