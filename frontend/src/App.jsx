import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Events from "./pages/Events.jsx";
import Registrations from "./pages/Registrations.jsx";

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="page-container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/events" element={<Events />} />
          <Route path="/registrations" element={<Registrations />} />
          <Route path="*" element={<Dashboard />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <span>Campus Events <span className="footer-dot">✳</span> Built for bringing people together.</span>
        <span>Roll No: 2500320100340 <span className="footer-divider">/</span> Name: Astha Gupta</span>
      </footer>
    </div>
  );
}
