import services from "../data/services";
import ServiceCard from "../components/ServiceCard";

export default function Services({ onSelectService }) {
  return (
    <section
      id="services"
      style={{
        padding: "70px 20px",
        backgroundColor: "#f7f1ed",
        textAlign: "center",
      }}
    >
      <h2
        style={{
          fontSize: "38px",
        }}
      >
        Our Services
      </h2>

      <p
        style={{
          color: "#666666",
          marginBottom: "40px",
        }}
      >
        Choose a lash or brow service.
      </p>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "25px",
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            onSelectService={onSelectService}
          />
        ))}
      </div>
    </section>
  );
}