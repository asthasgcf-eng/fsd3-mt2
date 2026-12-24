import { useEffect, useState } from "react";
import { deleteEvent, getEvents } from "../services/event.service.js";

const dateFormatter = new Intl.DateTimeFormat(undefined, {
  month: "short",
  day: "numeric",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
});

export default function EventList({ refreshKey = 0 }) {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    getEvents(search)
      .then((data) => {
        if (active) {
          setEvents(data);
          setError("");
        }
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [search, refreshKey]);

  async function remove(id) {
    if (!window.confirm("Delete this event? This action cannot be undone.")) return;
    setError("");
    try {
      await deleteEvent(id);
      setEvents((current) => current.filter((event) => event._id !== id));
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return (
    <section className="panel events-panel">
      <div className="panel-heading event-list-heading">
        <div>
          <span className="eyebrow">YOUR PROGRAMME</span>
          <h2>All events <span className="count-pill">{events.length}</span></h2>
        </div>
        <label className="search-box">
          <span className="sr-only">Search events by title</span>
          <span aria-hidden="true">⌕</span>
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search events" />
        </label>
      </div>
      {error && <p className="notice-error" role="alert">{error}</p>}
      {loading ? (
        <p className="empty-state">Loading events…</p>
      ) : events.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon" aria-hidden="true">✳</span>
          <strong>{search ? "No matching events" : "Your calendar is a blank canvas"}</strong>
          <span>{search ? "Try another title or clear your search." : "Create your first event to get things moving."}</span>
        </div>
      ) : (
        <div className="event-list">
          {events.map((event) => (
            <article className="event-row" key={event._id}>
              <div className={`event-symbol symbol-${event.category.toLowerCase()}`} aria-hidden="true">
                {event.category === "Workshop" ? "⌘" : event.category === "Seminar" ? "◉" : event.category === "Hackathon" ? "⌁" : "✦"}
              </div>
              <div className="event-main">
                <div className="event-title-line">
                  <h3>{event.title}</h3>
                  <span className={`category-tag tag-${event.category.toLowerCase()}`}>{event.category}</span>
                </div>
                <p className="event-description">{event.description}</p>
                <div className="event-meta">
                  <span><span aria-hidden="true">◷</span> {dateFormatter.format(new Date(event.eventDate))}</span>
                  <span><span aria-hidden="true">⌖</span> {event.venue}</span>
                  <span><span aria-hidden="true">♙</span> Up to {event.maxParticipants}</span>
                </div>
              </div>
              <button className="icon-button delete-button" type="button" onClick={() => remove(event._id)} aria-label={`Delete ${event.title}`} title="Delete event">
                ×
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
