import { apiRequest } from "./api.js";

export function getEvents(search = "") {
  const query = search ? `?search=${encodeURIComponent(search)}` : "";
  return apiRequest(`/events${query}`);
}

export function createEvent(event) {
  return apiRequest("/events", {
    method: "POST",
    body: JSON.stringify(event),
  });
}

export function deleteEvent(id) {
  return apiRequest(`/events/${id}`, { method: "DELETE" });
}
