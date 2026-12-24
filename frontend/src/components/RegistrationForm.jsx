import { useEffect, useState } from "react";
import { getEvents } from "../services/event.service.js";
import { createRegistration } from "../services/registration.service.js";

const emptyForm = { studentName: "", rollNumber: "", email: "", department: "", eventId: "" };

export default function RegistrationForm({ onRegistered }) {
  const [form, setForm] = useState(emptyForm);
  const [events, setEvents] = useState([]);
  const [loadingEvents, setLoadingEvents] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getEvents()
      .then(setEvents)
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoadingEvents(false));
  }, []);

  function update(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
    setError("");
    setSuccess("");
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setSaving(true);
    try {
      await createRegistration(form);
      setForm(emptyForm);
      setSuccess("You're on the list! Your registration has been saved.");
      onRegistered();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="panel form-panel registration-form-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">SAVE YOUR SPOT</span>
          <h2>Student registration</h2>
          <p className="panel-subtitle">A few details and you're in.</p>
        </div>
        <span className="heading-icon" aria-hidden="true">↗</span>
      </div>
      <form className="stack-form" onSubmit={submit}>
        <label>
          Full name
          <input name="studentName" value={form.studentName} onChange={update} placeholder="Your name" required maxLength={100} />
        </label>
        <div className="field-row">
          <label>
            Roll number
            <input name="rollNumber" value={form.rollNumber} onChange={update} placeholder="e.g. CSE14-001" required maxLength={40} />
          </label>
          <label>
            Department
            <input name="department" value={form.department} onChange={update} placeholder="e.g. Computer Science" required maxLength={100} />
          </label>
        </div>
        <label>
          Email address
          <input name="email" type="email" value={form.email} onChange={update} placeholder="you@college.edu" required maxLength={254} />
        </label>
        <label>
          Choose an event
          <select name="eventId" value={form.eventId} onChange={update} required disabled={loadingEvents || events.length === 0}>
            <option value="">{loadingEvents ? "Loading events…" : events.length ? "Select an event" : "No events available yet"}</option>
            {events.map((event) => (
              <option key={event._id} value={event._id}>
                {event.title} · {new Date(event.eventDate).toLocaleDateString()}
              </option>
            ))}
          </select>
        </label>
        {error && <p className="form-error" role="alert">{error}</p>}
        {success && <p className="form-success" role="status">{success}</p>}
        <button className="button button-primary full-button" type="submit" disabled={saving || loadingEvents || events.length === 0}>
          {saving ? "Saving…" : "Complete registration"} <span aria-hidden="true">↗</span>
        </button>
      </form>
    </section>
  );
}
