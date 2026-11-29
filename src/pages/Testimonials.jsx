const reviews = [
  {
    id: 1,
    name: "Sophia",
    text: "I love how natural my lashes look.",
  },

  {
    id: 2,
    name: "Emily",
    text: "My brow lamination came out beautiful.",
  },

  {
    id: 3,
    name: "Jessica",
    text: "Great experience and beautiful results.",
  },
];

export default function Testimonials() {
  return (
    <section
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
        Client Reviews
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "25px",
          marginTop: "35px",
        }}
      >
        {reviews.map((review) => (
          <div
            key={review.id}
            style={{
              width: "280px",
              padding: "25px",
              backgroundColor: "white",
              border: "1px solid #dddddd",
              borderRadius: "8px",
            }}
          >
            <p>★★★★★</p>

            <p>{review.text}</p>

            <strong>{review.name}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}