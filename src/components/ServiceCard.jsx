export default function ServiceCard({ service, onSelectService }) {
  function handleBook() {
    onSelectService(service.name);
  }

  return (
    <div
      style={{
        width: "280px",
        padding: "25px",
        backgroundColor: "white",
        border: "1px solid #e0d5cf",
        borderRadius: "8px",
      }}
    >
      <h3
        style={{
          color: "#3f332f",
        }}
      >
        {service.name}
      </h3>

      <p
        style={{
          color: "#666666",
          lineHeight: "1.5",
        }}
      >
        {service.description}
      </p>

      <p>
        <strong>Price:</strong> ${service.price}
      </p>

      <p>
        <strong>Time:</strong> {service.time}
      </p>

      <a
        href="#booking"
        onClick={handleBook}
        style={{
          display: "inline-block",
          marginTop: "10px",
          padding: "10px 18px",
          backgroundColor: "#7d5a50",
          color: "white",
          textDecoration: "none",
          borderRadius: "4px",
        }}
      >
        Book Service
      </a>
    </div>
  );
}