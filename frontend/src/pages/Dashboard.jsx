import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import EventList from "../components/EventList.jsx";
import { getEvents } from "../services/event.service.js";
import { getRegistrations } from "../services/registration.service.js";

export default function Dashboard() {
  const [stats, setStats] = useState({ events: null, registrations: null });
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getEvents(), getRegistrations()])
      .then(([events, registrations]) => setStats({ events: events.length, registrations: registrations.length }))
      .catch((requestError) => setError(requestError.message));
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow hero-eyebrow"><span className="live-dot" /> CAMPUS HAPPENINGS</span>
          <h1>Make room for<br /><span>something great.</span></h1>
          <p>Discover what’s happening on campus. Find your people, learn something new, and make it count.</p>
          <Link className="button button-dark" to="/events">Explore events <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-sun">✳</div>
          <div className="art-note note-top">IDEAS<br />IN MOTION</div>
          <div className="art-note note-bottom">MEET<br />YOUR CREW <span>↗</span></div>
          <div className="art-spark spark-one">✦</div>
          <div className="art-spark spark-two">✳</div>
        </div>
      </section>
      {error && <p className="notice-error" role="alert">{error}</p>}
      <section className="stats-grid" aria-label="Campus event statistics">
        <article className="stat-card stat-lime">
          <span className="stat-label">TOTAL EVENTS</span>
          <strong>{stats.events ?? "—"}</strong>
          <span className="stat-foot">Ideas worth showing up for <span aria-hidden="true">↗</span></span>
          <span className="stat-decoration" aria-hidden="true">✳</span>
        </article>
        <article className="stat-card stat-lilac">
          <span className="stat-label">STUDENT SIGN-UPS</span>
          <strong>{stats.registrations ?? "—"}</strong>
          <span className="stat-foot">Making campus memories <span aria-hidden="true">↗</span></span>
          <span className="stat-decoration" aria-hidden="true">✦</span>
        </article>
        <article className="stat-card stat-peach">
          <span className="stat-label">YOUR NEXT STEP</span>
          <strong className="stat-text">Get<br />involved.</strong>
          <Link className="stat-foot stat-link" to="/registrations">Find your next thing <span aria-hidden="true">↗</span></Link>
          <span className="stat-decoration" aria-hidden="true">↗</span>
        </article>
      </section>
      <section className="dashboard-events">
        <div className="section-intro">
          <div><span className="eyebrow">ON THE HORIZON</span><h2>Coming up on campus</h2></div>
          <Link className="text-link" to="/events">See all events <span aria-hidden="true">↗</span></Link>
        </div>
        <EventList />
      </section>
    </>
  );
}
