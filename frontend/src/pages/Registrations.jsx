import { useEffect, useState } from "react";
import RegistrationForm from "../components/RegistrationForm.jsx";
import { getRegistrations } from "../services/registration.service.js";

const dateFormatter = new Intl.DateTimeFormat(undefined, {
  month: "short",
  day: "numeric",
  year: "numeric",
});

export default function Registrations() {
  const [registrations, setRegistrations] = useState([]);
  const [refreshKey, setRefreshKey] = useState(0);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getRegistrations()
      .then((data) => {
        if (active) {
          setRegistrations(data);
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
  }, [refreshKey]);

  return (
    <>
      <section className="page-heading">
        <span className="eyebrow">GOOD THINGS START HERE</span>
        <h1>Find your <span>next thing.</span></h1>
        <p>Pick an event, save your spot, and we’ll see you there.</p>
      </section>
      <div className="registration-layout">
        <RegistrationForm onRegistered={() => setRefreshKey((key) => key + 1)} />
        <section className="panel registration-list-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">THE PEOPLE SHOWING UP</span>
              <h2>Registered students <span className="count-pill">{registrations.length}</span></h2>
            </div>
            <span className="heading-icon" aria-hidden="true">◎</span>
          </div>
          {error && <p className="notice-error" role="alert">{error}</p>}
          {loading ? (
            <p className="empty-state">Loading registrations…</p>
          ) : registrations.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon" aria-hidden="true">♡</span>
              <strong>First one on the list?</strong>
              <span>Registrations will show up here once students sign up.</span>
            </div>
          ) : (
            <div className="registration-list">
              {registrations.map((registration) => (
                <article className="registration-row" key={registration._id}>
                  <div className="student-avatar" aria-hidden="true">
                    {registration.studentName.trim().charAt(0).toUpperCase()}
                  </div>
                  <div className="student-info">
                    <h3>{registration.studentName}</h3>
                    <span>{registration.rollNumber} <span aria-hidden="true">·</span> {registration.department}</span>
                    <span className="student-email">{registration.email}</span>
                  </div>
                  <div className="registered-event">
                    <strong>{registration.eventId?.title || "Event unavailable"}</strong>
                    <span>{registration.eventId?.category || "No event details"}{registration.eventId?.venue ? ` · ${registration.eventId.venue}` : ""}</span>
                    {registration.eventId?.eventDate && (
                      <span>{dateFormatter.format(new Date(registration.eventId.eventDate))}</span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  );
}
