export default function Navbar() {
  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "18px 40px",
        backgroundColor: "#f7f1ed",
        borderBottom: "1px solid #e5d8d0",
      }}
    >
      <a
        href="#home"
        style={{
          textDecoration: "none",
          color: "#3f332f",
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: "27px",
            letterSpacing: "2px",
          }}
        >
          Lash MD+
        </h2>
      </a>

      <div
        style={{
          display: "flex",
          gap: "28px",
          alignItems: "center",
        }}
      >
        <a className="nav-link" href="#home">
          Home
        </a>

        <a className="nav-link" href="#services">
          Services
        </a>

        <a className="nav-link" href="#booking">
          Book
        </a>

        <a className="nav-link" href="#contact">
          Contact
        </a>

        <a className="nav-book-button" href="#booking">
          Book Appointment
        </a>
      </div>
    </nav>
  );
}