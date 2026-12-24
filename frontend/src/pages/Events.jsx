import { useState } from "react";
import EventForm from "../components/EventForm.jsx";
import EventList from "../components/EventList.jsx";

export default function Events() {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <>
      <section className="page-heading">
        <span className="eyebrow">PLAN SOMETHING GOOD</span>
        <h1>Events <span>make it happen.</span></h1>
        <p>Build the campus calendar one great idea at a time.</p>
      </section>
      <div className="events-layout">
        <EventForm onCreated={() => setRefreshKey((key) => key + 1)} />
        <EventList refreshKey={refreshKey} />
      </div>
    </>
  );
}
