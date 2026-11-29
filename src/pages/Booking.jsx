import BookingForm from "../components/BookingForm";
import SavedAppointment from "../components/SavedAppointment";

export default function Booking({ selectedService }) {
  return (
    <section
      id="booking"
      style={{
        padding: "70px 20px",
        backgroundColor: "#fffdfb",
      }}
    >
      <div
        style={{
          textAlign: "center",
          marginBottom: "35px",
        }}
      >
        <h2
          style={{
            fontSize: "38px",
          }}
        >
          Book an Appointment
        </h2>

        <p
          style={{
            color: "#666666",
          }}
        >
          Choose your service, preferred date, and time.
        </p>
      </div>

      <BookingForm selectedService={selectedService} />

      <SavedAppointment />
    </section>
  );
}