import { useEffect, useState } from "react";

export default function BookingForm({ selectedService }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
    }
  }, [selectedService]);

  function handleSubmit(event) {
    event.preventDefault();

    const appointment = {
      name: name,
      email: email,
      phone: phone,
      service: service,
      date: date,
      time: time,
      notes: notes,
    };

    localStorage.setItem("appointment", JSON.stringify(appointment));

    setSubmitted(true);
  }

  function handleNewBooking() {
    setName("");
    setEmail("");
    setPhone("");
    setService("");
    setDate("");
    setTime("");
    setNotes("");
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          padding: "30px",
          backgroundColor: "white",
          border: "1px solid #dddddd",
          borderRadius: "8px",
          textAlign: "center",
        }}
      >
        <h3>Appointment Request Submitted</h3>

        <p>Thank you, {name}!</p>

        <p>
          <strong>Service:</strong> {service}
        </p>

        <p>
          <strong>Date:</strong> {date}
        </p>

        <p>
          <strong>Time:</strong> {time}
        </p>

        <p>We will contact you to confirm your appointment.</p>

        <button
          onClick={handleNewBooking}
          style={{
            padding: "10px 18px",
            backgroundColor: "#7d5a50",
            color: "white",
            border: "none",
            borderRadius: "4px",
          }}
        >
          Book Another Appointment
        </button>
      </div>
    );
  }

  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginTop: "6px",
  };

  const fieldStyle = {
    marginBottom: "18px",
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        maxWidth: "600px",
        margin: "0 auto",
        padding: "30px",
        backgroundColor: "white",
        border: "1px solid #dddddd",
        borderRadius: "8px",
      }}
    >
      <div style={fieldStyle}>
        <label>
          Name
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            style={inputStyle}
          />
        </label>
      </div>

      <div style={fieldStyle}>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            style={inputStyle}
          />
        </label>
      </div>

      <div style={fieldStyle}>
        <label>
          Phone Number
          <input
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            required
            style={inputStyle}
          />
        </label>
      </div>

      <div style={fieldStyle}>
        <label>
          Service
          <select
            value={service}
            onChange={(event) => setService(event.target.value)}
            required
            style={inputStyle}
          >
            <option value="">Select a service</option>

            <option value="Classic Lash Extensions">
              Classic Lash Extensions
            </option>

            <option value="Hybrid Lash Extensions">
              Hybrid Lash Extensions
            </option>

            <option value="Volume Lash Extensions">
              Volume Lash Extensions
            </option>

            <option value="Lash Lift">
              Lash Lift
            </option>

            <option value="Brow Lamination">
              Brow Lamination
            </option>

            <option value="Brow Tint">
              Brow Tint
            </option>
          </select>
        </label>
      </div>

      <div style={fieldStyle}>
        <label>
          Preferred Date
          <input
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            required
            style={inputStyle}
          />
        </label>
      </div>

      <div style={fieldStyle}>
        <label>
          Preferred Time
          <select
            value={time}
            onChange={(event) => setTime(event.target.value)}
            required
            style={inputStyle}
          >
            <option value="">Select a time</option>

            <option value="9:00 AM">9:00 AM</option>
            <option value="10:00 AM">10:00 AM</option>
            <option value="11:00 AM">11:00 AM</option>
            <option value="1:00 PM">1:00 PM</option>
            <option value="2:00 PM">2:00 PM</option>
            <option value="3:00 PM">3:00 PM</option>
            <option value="4:00 PM">4:00 PM</option>
          </select>
        </label>
      </div>

      <div style={fieldStyle}>
        <label>
          Notes
          <textarea
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Optional notes"
            rows="4"
            style={inputStyle}
          />
        </label>
      </div>

      <button
        type="submit"
        style={{
          width: "100%",
          padding: "12px",
          backgroundColor: "#7d5a50",
          color: "white",
          border: "none",
          borderRadius: "4px",
          fontSize: "16px",
        }}
      >
        Book Appointment
      </button>
    </form>
  );
}