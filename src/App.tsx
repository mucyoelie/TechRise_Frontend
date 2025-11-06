import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar"; // ✅ adjust path if needed
import Home from "./pages/Home";
// Example placeholder pages
const Dashboard = () => <h1 className="p-6 text-2xl">Dashboard Page</h1>;
const Services = () => <h1 className="p-6 text-2xl">Services Page</h1>;
const Projects = () => <h1 className="p-6 text-2xl">Projects Page</h1>;
const Team = () => <h1 className="p-6 text-2xl">Team Page</h1>;
const Contact = () => <h1 className="p-6 text-2xl">Contact Page</h1>;

const App: React.FC = () => {
  const handleLogout = () => {
    alert("You have been logged out!");
  };

  const handleSearch = (q: string) => {
    alert(`Searching for: ${q}`);
  };

  return (
    <Router>
      <NavBar onLogout={handleLogout} onSearch={handleSearch} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/team" element={<Team />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
};

export default App;
