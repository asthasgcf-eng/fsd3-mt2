import { apiRequest } from "./api.js";

export function getRegistrations() {
  return apiRequest("/registrations");
}

export function createRegistration(registration) {
  return apiRequest("/registrations", {
    method: "POST",
    body: JSON.stringify(registration),
  });
}
