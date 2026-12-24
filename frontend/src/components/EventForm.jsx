import { useState } from "react";
import { createEvent } from "../services/event.service.js";

const initialForm = {
  title: "",
  description: "",
  category: "Workshop",
  venue: "",
  eventDate: "",
  maxParticipants: "",
};

const categories = ["Workshop", "Seminar", "Hackathon", "Competition"];

export default function EventForm({ onCreated }) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function update(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    setSaving(true);
    try {
      await createEvent({ ...form, maxParticipants: Number(form.maxParticipants) });
      setForm(initialForm);
      onCreated();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="panel form-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">EVENT SETUP</span>
          <h2>Create an event</h2>
        </div>
        <span className="heading-icon" aria-hidden="true">✳</span>
      </div>
      <form className="stack-form" onSubmit={submit}>
        <label>
          Event title
          <input name="title" value={form.title} onChange={update} placeholder="e.g. Design thinking workshop" required maxLength={100} />
        </label>
        <label>
          Description
          <textarea name="description" value={form.description} onChange={update} placeholder="What should attendees know?" required rows="3" maxLength={1000} />
        </label>
        <div className="field-row">
          <label>
            Category
            <select name="category" value={form.category} onChange={update}>
              {categories.map((category) => <option key={category}>{category}</option>)}
            </select>
          </label>
          <label>
            Venue
            <input name="venue" value={form.venue} onChange={update} placeholder="Building / room" required maxLength={120} />
          </label>
        </div>
        <div className="field-row">
          <label>
            Date &amp; time
            <input name="eventDate" type="datetime-local" value={form.eventDate} onChange={update} required />
          </label>
          <label>
            Participant limit
            <input name="maxParticipants" type="number" min="1" step="1" value={form.maxParticipants} onChange={update} placeholder="e.g. 80" required />
          </label>
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="button button-primary full-button" type="submit" disabled={saving}>
          {saving ? "Creating…" : "Create event"} <span aria-hidden="true">↗</span>
        </button>
      </form>
    </section>
  );
}
