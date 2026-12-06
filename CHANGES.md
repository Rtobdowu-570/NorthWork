# NorthWork — logic bug fixes (before → after)

Lines starting with `-` are **before**, lines starting with `+` are **after**. Empty files (HomePage, FilterSheet, Toast, index.css) were left alone.

## App.jsx

```diff
@@ -3,18 +3,19 @@
 import JobPage from './pages/JobPage'
 import NotFoundPage from './pages/NotFoundPage'
 import MainLayout from './layout/MainLayout'
-import useLocalStorage from './hooks/useLocalStorage'
-function App() {
-  const router = createBrowserRouter(
-    createRoutesFromElements(
-      <Route path='/' element={<MainLayout/>} >
-        <Route index element={<HomePage />} />
-        <Route path='/jobs:id' element={<JobPage />} />
-        <Route path='*' element={<NotFoundPage/>}/>
-      </Route>
-    )
+
+// Created once, outside the component, so it isn't rebuilt on every render.
+const router = createBrowserRouter(
+  createRoutesFromElements(
+    <Route path='/' element={<MainLayout/>} >
+      <Route index element={<HomePage />} />
+      <Route path='jobs/:id' element={<JobPage />} />
+      <Route path='*' element={<NotFoundPage/>}/>
+    </Route>
   )
+)
 
+function App() {
   return <RouterProvider router={router} />
 }
 

```

## components/ActiveFilters.jsx

```diff
@@ -1,7 +1,15 @@
-import { useState } from "react";
+import { X } from "lucide-react";
+import { ANY_LOCATION } from "../utils/constants";
 import { formatSalary } from "../utils/formatters";
+
+// clearOne(key, value) — value is only passed for "types" (the type to remove).
 function ActiveFilters({ filters, clearOne, onClear }) {
-  const {query, types, location, remoteOnly, minSalary} = filters
+  const { query, types = [], location, remoteOnly, minSalary } = filters
+  const hasLocation = location && location !== ANY_LOCATION
+  const hasActive = query || types.length > 0 || hasLocation || remoteOnly || minSalary > 0
+
+  if (!hasActive) return null
+
   return (
     <>
       <ul className="chips" aria-label="Active filters">
@@ -12,40 +20,40 @@
               aria-label={`Remove ${query} filter`}
               onClick={() => clearOne('query')}
             >
-            <svg className="icon" aria-hidden="true"><use href="#i-x" /></svg></button>
+            <X className="icon" aria-hidden="true" /></button>
           </li>
         )}
 
         {types.map((type) => (
-          <li className="chip" key={types}>{type}
+          <li className="chip" key={type}>{type}
             <button className="chip__x"
               type="button"
               aria-label={`Remove ${type} filter`}
-              onClick={() => clearOne('type')}
+              onClick={() => clearOne('types', type)}
             >
-            <svg className="icon" aria-hidden="true"><use href="#i-x" /></svg></button>
+            <X className="icon" aria-hidden="true" /></button>
           </li>
         ))}
 
-        {location && (
+        {hasLocation && (
           <li className="chip">{location}
             <button className="chip__x"
               type="button"
               aria-label={`Remove ${location} filter`}
               onClick={() => clearOne('location')}
             >
-            <svg className="icon" aria-hidden="true"><use href="#i-x" /></svg></button>
+            <X className="icon" aria-hidden="true" /></button>
           </li>
         )}
 
         {remoteOnly && (
-          <li className="chip">{remoteOnly}
+          <li className="chip">Remote only
             <button className="chip__x"
               type="button"
-              aria-label={`Remove ${remoteOnly} filter`}
+              aria-label="Remove Remote only filter"
               onClick={() => clearOne('remoteOnly')}
             >
-            <svg className="icon" aria-hidden="true"><use href="#i-x" /></svg></button>
+            <X className="icon" aria-hidden="true" /></button>
           </li>
         )}
 
@@ -53,10 +61,10 @@
           <li className="chip">{formatSalary(minSalary)}
             <button className="chip__x"
               type="button"
-              aria-label={`Remove ${minSalary} filter`}
+              aria-label={`Remove ${formatSalary(minSalary)} salary filter`}
               onClick={() => clearOne('minSalary')}
             >
-            <svg className="icon" aria-hidden="true"><use href="#i-x" /></svg></button>
+            <X className="icon" aria-hidden="true" /></button>
           </li>
         )}
 

```

## components/ApplyButton.jsx

```diff
@@ -1,12 +1,21 @@
+import { CircleCheck } from "lucide-react";
+
+// disabled = already applied
 function ApplyButton({onClick, disabled}) {
   return (
     <>
-      <button className="btn btn--block btn--applied" type="button" onClick={onClick} disabled={disabled}>
-        {onClick === false ? 'Apply now' : <svg className="icon"
-          aria-hidden="true">
-          <use href="#i-check-circle" />
-        </svg>}
-        Applied
+      <button
+        className={`btn btn--block ${disabled ? 'btn--applied' : 'btn--primary'}`}
+        type="button"
+        onClick={onClick}
+        disabled={disabled}
+      >
+        {disabled ? (
+          <>
+            <CircleCheck className="icon" aria-hidden="true" />
+            Applied
+          </>
+        ) : 'Apply now'}
       </button>
     </>
   )

```

## components/FilterPanel.jsx

```diff
@@ -1,17 +1,33 @@
+import { ChevronDown, Globe } from "lucide-react";
 import {JOB_TYPES, SALARY_OPTIONS} from  '../utils/constants.js'
-function FilterPanel({ filters, onChange, selectedFilter, onClear, locationOptions, typeTotal }) {
+
+// typeTotal: number of jobs per type, e.g. { "Full-time": 4, "Contract": 2 }
+function FilterPanel({ filters, onChange, selectedFilter = [], onClear, locationOptions = [], typeTotal = {} }) {
+  const selectedTypes = filters.types ?? []
+
+  const toggleType = (jobType, checked) => {
+    const next = checked
+      ? [...selectedTypes, jobType]
+      : selectedTypes.filter((t) => t !== jobType)
+    onChange('types', next)
+  }
+
   return (
     <>
     <div className="sidebar">
       <aside className="filters" aria-label="Filters">
-        <div className="filters__head"><h2>Filters</h2><span className="count">{(selectedFilter).length} active</span></div>
+        <div className="filters__head"><h2>Filters</h2><span className="count">{selectedFilter.length} active</span></div>
           <fieldset className="group">
             <legend>Job type</legend>
-            {JOB_TYPES.map((jobType, index) => (
-              <label className="check" key={index}>
-                <input type="checkbox" />
+            {JOB_TYPES.map((jobType) => (
+              <label className="check" key={jobType}>
+                <input
+                  type="checkbox"
+                  checked={selectedTypes.includes(jobType)}
+                  onChange={(e) => toggleType(jobType, e.target.checked)}
+                />
                 {jobType}
-                <span className="check__count">{typeTotal}</span>
+                <span className="check__count">{typeTotal[jobType] ?? 0}</span>
               </label>
             ))}
           </fieldset>
@@ -30,16 +46,15 @@
                        </option>
                      ))}
                    </select>
-               <svg className="icon" aria-hidden="true"><use href="#i-chevron-down"/></svg>
+               <ChevronDown className="icon" aria-hidden="true" />
              </div>
              <label className="switch">
               <span className="switch__label">
-                <svg className="icon" aria-hidden="true">
-                  <use href="#i-globe" /></svg>Remote only</span>
+                <Globe className="icon" aria-hidden="true" />Remote only</span>
               <input type="checkbox"
                 role="switch"
                 checked={filters.remoteOnly}
-                onChange={(e) => onChange('remote', e.target.checked) }
+                onChange={(e) => onChange('remoteOnly', e.target.checked) }
               />
              </label>
            </div>

```

## components/Header.jsx

```diff
@@ -1,18 +1,21 @@
-function Header({savedJobTotal}) {
+import { Link, NavLink } from "react-router";
+import { Bookmark, Briefcase } from "lucide-react";
+
+function Header({savedJobTotal = 0}) {
   return (
     <>
       <header className="header">
          <div className="container header__inner">
            <div className="header__left">
-             <a className="brand" href="#"><span className="brand__logo"><svg className="icon" aria-hidden="true"><use href="#i-briefcase"/></svg></span>Northwork</a>
+             <Link className="brand" to="/"><span className="brand__logo"><Briefcase className="icon" aria-hidden="true" /></span>Northwork</Link>
              <nav className="nav" aria-label="Main">
-               <a href="#" aria-current="page">Jobs</a>
+               <NavLink to="/" end>Jobs</NavLink>
                <a href="#">Companies</a>
                <a href="#">Salaries</a>
              </nav>
            </div>
            <div className="header__right">
-            <button className="btn btn--outline" type="button"><svg className="icon" aria-hidden="true"><use href="#i-bookmark" /></svg> Saved jobs <span className="count">{savedJobTotal}</span></button>
+            <button className="btn btn--outline" type="button"><Bookmark className="icon" aria-hidden="true" /> Saved jobs <span className="count">{savedJobTotal}</span></button>
              <button className="btn btn--primary" type="button">Post a job</button>
            </div>
          </div>

```

## components/JobCard.jsx

```diff
@@ -1,34 +1,38 @@
+import { Link } from "react-router";
+import { Banknote, Clock, MapPin } from "lucide-react";
 import { formatSalary, formatDate, splitTags } from "../utils/formatters";
 import SaveButton from "./SaveButton";
-function JobCard(job) {
+
+function JobCard({ job }) {
   const { visible, extra } = splitTags(job.tags);
+  const jobUrl = `/jobs/${job.id}`;
 
  return(
   <article className="job-card">
-    <div className="job-card__avatar avatar--primary" aria-hidden="true">L</div>
+    <div className="job-card__avatar avatar--primary" aria-hidden="true">{job.company?.charAt(0)}</div>
       <div className="job-card__body">
         <div className="job-card__top">
           <div>
             <div className="job-card__title-row">
-              <h3 className="job-card__title"><a href="#">{job.title}</a></h3>
-                {job.remote !== true ? '' : <span className="badge-remote">remote</span>}
+              <h3 className="job-card__title"><Link to={jobUrl}>{job.title}</Link></h3>
+                {job.remote && <span className="badge-remote">Remote</span>}
             </div>
             <p className="job-card__company">{job.company}</p>
          </div>
          <SaveButton job={job} />
             </div>
               <ul className="job-card__meta">
-                <li><svg className="icon" aria-hidden="true"><use href="#i-map-pin"/></svg>{job.location}</li>
-                <li><svg className="icon" aria-hidden="true"><use href="#i-clock"/></svg>{job.type}</li>
-                <li className="job-card__salary"><svg className="icon" aria-hidden="true"><use href="#i-banknote"/></svg>{formatSalary(job.salaryMin, job.salaryMax)}</li>
+                <li><MapPin className="icon" aria-hidden="true" />{job.location}</li>
+                <li><Clock className="icon" aria-hidden="true" />{job.type}</li>
+                <li className="job-card__salary"><Banknote className="icon" aria-hidden="true" />{formatSalary(job.salaryMin, job.salaryMax)}</li>
               </ul>
               <ul className="tags">
-                {visible.map((t) => <span key={t} className="tag">{t}</span>)}
-                {extra > 0 && <span className="tag tag--more">+{extra}</span>}
+                {visible.map((t) => <li key={t} className="tag">{t}</li>)}
+                {extra > 0 && <li className="tag tag--more">+{extra}</li>}
               </ul>
           <div className="job-card__foot">
             <span className="job-card__posted">Posted {formatDate(job.postedAt)}</span>
-            <a className="job-card__link" href="#">View details</a>
+            <Link className="job-card__link" to={jobUrl}>View details</Link>
           </div>
       </div>
    </article>

```

## components/SaveButton.jsx

```diff
@@ -1,13 +1,18 @@
-import { useState } from "react";
-const  [saveJob, setSaveJob] = useState(false)
+import { Bookmark } from "lucide-react";
+import { useSavedJobs } from "../hooks/useLocalStorage";
+
 function SaveButton({ job }) {
+  const { isSaved, toggleSaved } = useSavedJobs()
+  const saved = isSaved(job.id)
+
   return (
     <>
       <button className="save-btn"
-        type="button" aria-pressed="false"
-        onChange={() => setSaveJob(true)}
-        aria-label={`Save ${job.title} at Fieldset`}>
-        <svg className="icon" aria-hidden="true"><use href="#i-bookmark" /></svg>
+        type="button"
+        aria-pressed={saved}
+        onClick={() => toggleSaved(job.id)}
+        aria-label={`${saved ? 'Unsave' : 'Save'} ${job.title} at ${job.company}`}>
+        <Bookmark className="icon" aria-hidden="true" fill={saved ? 'currentColor' : 'none'} />
       </button>
     </>
   )

```

## components/SearchBar.jsx

```diff
@@ -1,13 +1,26 @@
-function SearchBar({ value, onChange }) {
+import { Search, X } from "lucide-react";
+
+// onSubmit(value) is optional: called on Enter or the Search button,
+// e.g. to apply the query right away instead of waiting for the debounce.
+function SearchBar({ value, onChange, onSubmit }) {
+  const handleSubmit = (e) => {
+    e.preventDefault(); // stop the browser reloading the page
+    onSubmit?.(value.trim());
+  };
+
   return (
-    <>
-    <div className="search__field">
-      <svg className="icon" aria-hidden="true"><use href="#i-search"/></svg>
-      <input type="search" aria-label="Search jobs" value={value} onChange={(e) => onChange(e.target.value)} />
-      <button className="search__clear" type="button" aria-label="Clear search"><span><svg className="icon" aria-hidden="true"><use href="#i-x"/></svg></span></button>
-    </div>
-    <button className="btn btn--dark" type="submit">Search</button>
-    </>
+    <form className="search" role="search" onSubmit={handleSubmit}>
+      <div className="search__field">
+        <Search className="icon" aria-hidden="true" />
+        <input type="search" aria-label="Search jobs" value={value} onChange={(e) => onChange(e.target.value)} />
+        {value && (
+          <button className="search__clear" type="button" aria-label="Clear search" onClick={() => onChange('')}>
+            <span><X className="icon" aria-hidden="true" /></span>
+          </button>
+        )}
+      </div>
+      <button className="btn btn--dark" type="submit">Search</button>
+    </form>
   )
 }
 

```

## hooks/useJobs.js

```diff
@@ -1,26 +1,50 @@
-import { useState, useEffect } from 'react'
+import { useState, useEffect, useCallback } from 'react'
 
-export function useJobs() {
-  const [jobs, setJobs] = useState([])
-  const [loading, setLoading] = useState(true)
-  const [error, setError] = useState(null)
+const API_URL = 'http://localhost:8000/jobs'
 
+// Fetches a URL. `loading` stays true until the response for the current url/attempt arrives.
+function useFetch(url) {
+  const [attempt, setAttempt] = useState(0)
+  const [result, setResult] = useState({ key: null, data: null, error: null })
+  const requestKey = `${url}#${attempt}`
+
   useEffect(() => {
-    const fetchJobs = async () => {
-      try {
-        const res = await fetch('http://localhost:8000/jobs')
-        if (!res.ok) throw new Error(`Request failed with status ${res.status}`)
-        const data = await res.json()
-        setJobs(data)
-      } catch (err) {
+    const controller = new AbortController()
+    fetch(url, { signal: controller.signal })
+      .then((res) => {
+        if (!res.ok) {
+          const err = new Error(`Request failed with status ${res.status}`)
+          err.status = res.status
+          throw err
+        }
+        return res.json()
+      })
+      .then((data) => setResult({ key: requestKey, data, error: null }))
+      .catch((err) => {
+        if (err.name === 'AbortError') return
         console.error('Error fetching data', err)
-        setError(err)
-      } finally {
-        setLoading(false)
-      }
-    }
-    fetchJobs()
-  }, [])
+        setResult({ key: requestKey, data: null, error: err })
+      })
+    return () => controller.abort()
+  }, [url, requestKey])
 
-  return { jobs, loading, error }
+  const reload = useCallback(() => setAttempt((n) => n + 1), [])
+  const loading = result.key !== requestKey
+
+  return {
+    data: loading ? null : result.data,
+    loading,
+    error: loading ? null : result.error,
+    reload,
+  }
 }
+
+export function useJobs() {
+  const { data, loading, error, reload } = useFetch(API_URL)
+  return { jobs: data ?? [], loading, error, reload }
+}
+
+export function useJob(id) {
+  const { data, loading, error, reload } = useFetch(`${API_URL}/${id}`)
+  return { job: data, loading, error, reload }
+}

```

## hooks/useLocalStorage.js

```diff
@@ -1,24 +1,57 @@
-import { useState, useEffect } from 'react'
+import { useState, useEffect, useCallback, useRef } from 'react'
+import { SAVED_JOBS_KEY } from '../utils/constants'
 
+// Lets every component using the same key see a new value straight away.
+const SYNC_EVENT = 'local-storage-sync'
+
+function readValue(key, initialValue) {
+  try {
+    const jobItem = localStorage.getItem(key)
+    return jobItem !== null ? JSON.parse(jobItem) : initialValue;
+  }
+  catch (error) {
+    console.error('Error reading localStorage', error)
+    return initialValue;
+  }
+}
+
 export function useLocalStorage(key, initialValue) {
-  const [savedJob, setSavedJob] = useState(() => {
+  const initialRef = useRef(initialValue)
+  const [savedJob, setSavedJob] = useState(() => readValue(key, initialValue));
+
+  const setValue = useCallback((next) => {
+    const resolved = typeof next === 'function' ? next(readValue(key, initialRef.current)) : next
     try {
-      const jobItem = localStorage.getItem(key)
-      return jobItem !== null ? JSON.parse(jobItem) : initialValue;
+      localStorage.setItem(key, JSON.stringify(resolved));
     }
     catch (error) {
-      console.error('Error reading localStorage', error)
-      return initialValue;
+      console.error('Error writing to localStorage', error)
     }
-  });
+    setSavedJob(resolved)
+    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: key }))
+  }, [key])
 
   useEffect(() => {
-    try {
-      localStorage.setItem(key, JSON.stringify(savedJob));
+    const sync = (event) => {
+      const changedKey = event.type === 'storage' ? event.key : event.detail
+      if (changedKey === key) setSavedJob(readValue(key, initialRef.current))
     }
-    catch (error) {
-      console.error('Error writing to localStorage', error)
+    window.addEventListener('storage', sync)
+    window.addEventListener(SYNC_EVENT, sync)
+    return () => {
+      window.removeEventListener('storage', sync)
+      window.removeEventListener(SYNC_EVENT, sync)
     }
-  }, [key, savedJob])
-  return([savedJob, setSavedJob])
+  }, [key])
+
+  return [savedJob, setValue]
 }
+
+// Saved job ids, shared by SaveButton, JobPage and the header count.
+export function useSavedJobs() {
+  const [savedIds, setSavedIds] = useLocalStorage(SAVED_JOBS_KEY, [])
+  const isSaved = (id) => savedIds.includes(id)
+  const toggleSaved = (id) =>
+    setSavedIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]))
+  return { savedIds, isSaved, toggleSaved }
+}

```

## layout/MainLayout.jsx

```diff
@@ -1,10 +1,13 @@
 import { Outlet } from "react-router"
 import Header from "../components/Header"
+import { useSavedJobs } from "../hooks/useLocalStorage"
 
 function MainLayout() {
+  const { savedIds } = useSavedJobs()
+
   return (
     <>
-      <Header />
+      <Header savedJobTotal={savedIds.length} />
       <Outlet/>
     </>
   )

```

## pages/JobPage.jsx

```diff
@@ -1,33 +1,63 @@
 import { useState } from "react";
+import { Link, useParams } from "react-router";
+import { ArrowLeft, Bookmark, Calendar, CircleCheck, Clock, MapPin, ShieldCheck } from "lucide-react";
 import { formatDate, formatSalary, splitTags } from "../utils/formatters";
+import { useJob } from "../hooks/useJobs";
+import { useSavedJobs } from "../hooks/useLocalStorage";
 import ApplyButton from "../components/ApplyButton";
-function JobPage({ job }) {
-  const [isClicked, setIsCliked] = useState(false)
+import ErrorState from "../components/ErrorState";
+import SkeletonCard from "../components/SkeletonCard";
+import NotFoundPage from "./NotFoundPage";
+
+const PAGE_STYLE = { paddingTop: 24, paddingBottom: 32 };
+
+function JobPage() {
+  const { id } = useParams();
+  const { job, loading, error, reload } = useJob(id);
+  const { isSaved, toggleSaved } = useSavedJobs();
+  // Remember which job was applied to, so the state doesn't carry over to another job.
+  const [appliedJobId, setAppliedJobId] = useState(null);
+
+  if (loading) {
+    return <main className="container" style={PAGE_STYLE}><SkeletonCard /></main>;
+  }
+  if (error?.status === 404) return <NotFoundPage />;
+  if (error || !job) {
+    return (
+      <main className="container" style={PAGE_STYLE}>
+        <ErrorState title="Couldn't load this job" onRetry={reload} />
+      </main>
+    );
+  }
+
   const { visible, extra } = splitTags(job.tags);
-  const requirements = job.requirements;
+  const requirements = job.requirements ?? [];
+  const isClicked = appliedJobId === job.id;
+  const saved = isSaved(job.id);
+
   return (
     <>
-      <main className="container" style="padding-top: 24px; padding-bottom: 32px;">
-        <a className="back-link" href="index.html"><svg className="icon" aria-hidden="true"><use href="#i-arrow-left"/></svg> Back to jobs</a>
+      <main className="container" style={PAGE_STYLE}>
+        <Link className="back-link" to="/"><ArrowLeft className="icon" aria-hidden="true" /> Back to jobs</Link>
 
         <div className="detail">
           <article className="detail__main">
             <div className="detail__head">
-              <div className="detail__logo" aria-hidden="true">L</div>
+              <div className="detail__logo" aria-hidden="true">{job.company?.charAt(0)}</div>
               <div>
                 <div className="detail__title-row">
                   <h1 className="detail__title">{job.title}</h1>
-                  {job.remote !== true ? '':<span className="badge-remote">Remote</span>}
+                  {job.remote && <span className="badge-remote">Remote</span>}
                 </div>
                 <p className="detail__company">{job.company} · {job.location} · {job.type}</p>
                 <ul className="detail__meta">
-                  <li><svg className="icon" aria-hidden="true"><use href="#i-map-pin" /></svg>{job.location}</li>
-                  <li><svg className="icon" aria-hidden="true"><use href="#i-clock" /></svg>{job.type}</li>
-                  <li><svg className="icon" aria-hidden="true"><use href="#i-calendar" /></svg>{formatDate(job.postedAt)}</li>
+                  <li><MapPin className="icon" aria-hidden="true" />{job.location}</li>
+                  <li><Clock className="icon" aria-hidden="true" />{job.type}</li>
+                  <li><Calendar className="icon" aria-hidden="true" />{formatDate(job.postedAt)}</li>
                 </ul>
                 <ul className="tags" aria-label="Skills">
-                  {visible.map((j, index) => (
-                    <li className="tag" key={index}>{j}</li>
+                  {visible.map((tag) => (
+                    <li className="tag" key={tag}>{tag}</li>
                   ))}
                   {extra > 0 && <li className="tag tag--more">+{extra}</li>}
                 </ul>
@@ -44,17 +74,17 @@
             <section className="detail__section">
               <h2>Requirements</h2>
               <ul className="req-list">
-                {requirements.map((requirement, index) => (
-                  <li key={index}>{requirement}</li>
+                {requirements.map((requirement) => (
+                  <li key={requirement}>{requirement}</li>
                   ))}
               </ul>
             </section>
 
             {isClicked &&
               <div className="applied-note" role="status">
-                <svg className="icon" aria-hidden="true"><use href="#i-check-circle"/></svg>
+                <CircleCheck className="icon" aria-hidden="true" />
                 <div>
-                  <strong>{`You applied on ${formatDate(Date.now())}`}</strong>
+                  <strong>You applied today</strong>
                   <span>Application received — the team typically replies within 5 days.</span>
                 </div>
               </div>
@@ -64,21 +94,26 @@
           <aside className="summary" aria-label="Job summary">
             <div>
               <p className="summary__label">Salary range</p>
-              <p className="summary__salary">{`${formatSalary((job.salaryMin)-(job.SalaryMax))}`}</p>
+              <p className="summary__salary">{formatSalary(job.salaryMin, job.salaryMax)}</p>
               <p className="summary__extra">+ equity · annual bonus</p>
             </div>
             <dl className="summary__facts">
               <div><dt>Job type</dt><dd>{job.type}</dd></div>
-              {job.location !== true ?
-                <div><dt>Location</dt><dd>{job.location}</dd></div> :
-                <div><dt>Location</dt><dd>{job.location} · Remote ok</dd></div>
-                }
+              <div><dt>Location</dt><dd>{job.remote ? `${job.location} · Remote ok` : job.location}</dd></div>
               <div><dt>Posted</dt><dd>{formatDate(job.postedAt)}</dd></div>
             </dl>
             <hr/>
-            <ApplyButton  onClick={() => setIsCliked(true)} disabled={isClicked}/>
-            <button className="btn btn--block btn--outline" type="button" aria-pressed="false"><svg className="icon" aria-hidden="true"><use href="#i-bookmark"/></svg> Save job</button>
-            <p className="summary__trust"><svg className="icon" aria-hidden="true"><use href="#i-shield-check"/></svg> Verified employer · responds fast</p>
+            <ApplyButton onClick={() => setAppliedJobId(job.id)} disabled={isClicked}/>
+            <button
+              className="btn btn--block btn--outline"
+              type="button"
+              aria-pressed={saved}
+              onClick={() => toggleSaved(job.id)}
+            >
+              <Bookmark className="icon" aria-hidden="true" fill={saved ? 'currentColor' : 'none'} />
+              {saved ? ' Saved' : ' Save job'}
+            </button>
+            <p className="summary__trust"><ShieldCheck className="icon" aria-hidden="true" /> Verified employer · responds fast</p>
           </aside>
         </div>
       </main>

```

## pages/NotFoundPage.jsx

```diff
@@ -1,9 +1,12 @@
+import { Link } from "react-router";
+import { ArrowLeft, Compass } from "lucide-react";
+
 function NotFoundPage() {
   return (
     <main className="not-found">
         <div className="not-found__inner">
           <div className="not-found__icon" aria-hidden="true">
-            <svg className="icon"><use href="#i-compass"/></svg>
+            <Compass className="icon" />
           </div>
 
           <p className="not-found__code">404</p>
@@ -13,10 +16,10 @@
           </p>
 
           <div className="not-found__actions">
-            <a className="btn btn--primary btn--lg" href="index.html">
-              <svg className="icon" aria-hidden="true"><use href="#i-arrow-left"/></svg>
+            <Link className="btn btn--primary btn--lg" to="/">
+              <ArrowLeft className="icon" aria-hidden="true" />
               Back to jobs
-            </a>
+            </Link>
           </div>
         </div>
       </main>

```

## utils/constants.js

```diff
@@ -9,12 +9,13 @@
 export const ANY_LOCATION = "Anywhere";
 
 // Minimum salary pills. label is shown, value is what gets stored and compared.
+// Compared against job.salaryMax (150k–900k in data/jobs.json), so each step narrows the list.
 export const SALARY_OPTIONS = [
   { label: "Any", value: 0 },
-  { label: "30k+", value: 30000 },
-  { label: "50k+", value: 50000 },
-  { label: "80k+", value: 80000 },
-  { label: "100k+", value: 100000 },
+  { label: "200k+", value: 200000 },
+  { label: "300k+", value: 300000 },
+  { label: "500k+", value: 500000 },
+  { label: "700k+", value: 700000 },
 ];
 
 // Sort dropdown options.
@@ -37,3 +38,6 @@
 
 // How long to wait after typing before filtering (used by useDebounce).
 export const SEARCH_DEBOUNCE_MS = 300;
+
+// localStorage key for the list of saved job ids.
+export const SAVED_JOBS_KEY = "northwork:savedJobs";

```

## utils/filterJobs.js

```diff
@@ -1,13 +1,21 @@
 import { ANY_LOCATION } from '../utils/constants.js';
 
-export function filterJobs(jobs, filters) {
+const sorters = {
+  newest: (a, b) => new Date(b.postedAt) - new Date(a.postedAt),
+  'salary-desc': (a, b) => (b.salaryMax ?? 0) - (a.salaryMax ?? 0),
+};
+
+// savedIds: ids of saved jobs, only needed when filters.savedOnly is true.
+export function filterJobs(jobs, filters, savedIds = []) {
   const searchQuery = (filters.query ?? '').trim().toLowerCase();
   const selectedTypes = filters.types ?? [];
   const location = filters.location ?? ANY_LOCATION;
   const remoteOnly = filters.remoteOnly ?? false;
   const minSalary = filters.minSalary ?? 0;
+  const savedOnly = filters.savedOnly ?? false;
+  const sortBy = sorters[filters.sort] ?? sorters.newest;
 
-  return jobs.filter((job) => {
+  const result = jobs.filter((job) => {
     const searchableText = [
       job.title,
       job.type,
@@ -34,6 +42,11 @@
     // filter by minimum salary
     if (minSalary > 0 && (job.salaryMax ?? 0) < minSalary) return false;
 
+    // filter by saved
+    if (savedOnly && !savedIds.includes(job.id)) return false;
+
     return true;
   });
+
+  return result.sort(sortBy);
 }

```

## utils/formatters.js

```diff
@@ -1,24 +1,27 @@
+// $150000 -> "$150k"
+const toK = (n) => `$${Math.round(n / 1000)}k`;
+
 export function formatSalary(min, max) {
-  const k = (n) => `$${Math.round(n / 1000)}`;
-  if (min && max) {
-    return `${(min)} to ${(max)}`;
-  }
-  if (min) return `${(min)}+`;
+  if (min && max) return `${toK(min)} to ${toK(max)}`;
+  if (min) return `${toK(min)}+`;
+  if (max) return `Up to ${toK(max)}`;
   return 'salary not listed';
 }
 
 // format date
 export function formatDate(dateString) {
-  const days = Math.floor((Date.now() - new Date(dateString)) / 86400000);
-    if (days <= 0) return "today";
-    if (days === 1) return "1 day ago";
-    if (days < 7) return `${days} days ago`;
+  const date = new Date(dateString);
+  if (Number.isNaN(date.getTime())) return '';
+  const days = Math.floor((Date.now() - date) / 86400000);
+  if (days <= 0) return "today";
+  if (days === 1) return "1 day ago";
+  if (days < 7) return `${days} days ago`;
   const weeks = Math.floor(days / 7);
   if (weeks < 5) return weeks === 1 ? '1 week ago' : `${weeks} weeks ago`;
-  return new Date(dateString).toLocaleDateString("en-US", {
-      month: "short",
-      day: "numeric",
-    });
+  return date.toLocaleDateString("en-US", {
+    month: "short",
+    day: "numeric",
+  });
 }
 
 // location
@@ -27,6 +30,6 @@
 }
 
 // tag
-export function splitTags(tags, max = 3) {
+export function splitTags(tags = [], max = 3) {
   return { visible: tags.slice(0, max), extra: Math.max(0, tags.length - max) };
 }

```

