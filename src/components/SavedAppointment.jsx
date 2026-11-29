import { useState } from "react";

export default function SavedAppointment() {
  const [appointment, setAppointment] = useState(() => {
    const savedAppointment = localStorage.getItem("appointment");

    if (savedAppointment) {
      return JSON.parse(savedAppointment);
    }

    return null;
  });

  function handleDelete() {
    localStorage.removeItem("appointment");
    setAppointment(null);
  }

  if (!appointment) {
    return null;
  }

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "30px auto 0",
        padding: "25px",
        backgroundColor: "white",
        border: "1px solid #dddddd",
        borderRadius: "8px",
        textAlign: "center",
      }}
    >
      <h3>Saved Appointment</h3>

      <p>
        <strong>Name:</strong> {appointment.name}
      </p>

      <p>
        <strong>Service:</strong> {appointment.service}
      </p>

      <p>
        <strong>Date:</strong> {appointment.date}
      </p>

      <p>
        <strong>Time:</strong> {appointment.time}
      </p>

      <button
        onClick={handleDelete}
        style={{
          padding: "10px 18px",
          backgroundColor: "#7d5a50",
          color: "white",
          border: "none",
          borderRadius: "4px",
        }}
      >
        Delete Appointment
      </button>
    </div>
  );
}