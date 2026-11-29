export default function Home() {
  return (
    <section
      id="home"
      style={{
        minHeight: "75vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "60px 20px",
        backgroundColor: "#fdf8f5",
      }}
    >
      <div
        style={{
          maxWidth: "800px",
        }}
      >
        <p
          style={{
            fontSize: "14px",
            letterSpacing: "4px",
            color: "#9a7467",
          }}
        >
          LASHES • BROWS • BEAUTY
        </p>

        <h1
          style={{
            fontSize: "60px",
            margin: "15px 0",
            color: "#3f332f",
          }}
        >
          Lash MD+
        </h1>

        <h2
          style={{
            fontSize: "30px",
            fontWeight: "normal",
            color: "#6b554d",
          }}
        >
          Beauty Designed For You
        </h2>

        <p
          style={{
            fontSize: "18px",
            lineHeight: "1.7",
            color: "#6d625d",
            marginTop: "30px",
          }}
        >
          Discover lash and brow services designed to enhance your natural
          beauty. Explore our services and request your appointment online.
        </p>

        <div
          style={{
            marginTop: "35px",
            display: "flex",
            justifyContent: "center",
            gap: "15px",
            flexWrap: "wrap",
          }}
        >
          <a
            href="#services"
            style={{
              backgroundColor: "#7d5a50",
              color: "white",
              padding: "13px 25px",
              textDecoration: "none",
              borderRadius: "4px",
            }}
          >
            Explore Services
          </a>

          <a
            href="#booking"
            style={{
              color: "#7d5a50",
              padding: "12px 25px",
              textDecoration: "none",
              border: "1px solid #7d5a50",
              borderRadius: "4px",
            }}
          >
            Book Appointment
          </a>
        </div>
      </div>
    </section>
  );
}