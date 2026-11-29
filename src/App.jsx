import { useState } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Services from "./pages/Services";
import Booking from "./pages/Booking";
import Testimonials from "./pages/Testimonials";
import Contact from "./pages/Contact";

import "./App.css";

export default function App() {
  const [selectedService, setSelectedService] = useState("");

  function handleSelectService(serviceName) {
    setSelectedService(serviceName);
  }

  return (
    <div>
      <Navbar />

      <Home />

      <Services onSelectService={handleSelectService} />

      <Booking selectedService={selectedService} />

      <Testimonials />

      <Contact />

      <Footer />
    </div>
  );
}