function BracketMatch({
  title,
  home,
  away,
  winner,
}) {

  return (

    <div
      className="card mb-4 shadow"
      style={{
        background: "#151515",
        border: "1px solid #D4AF37",
        minHeight: "120px",
      }}
    >

      <div
        className="card-header text-center"
        style={{
          background: "#D4AF37",
          color: "#000",
          fontWeight: "bold",
        }}
      >
        {title}
      </div>

      <div className="card-body">

        <div
          className="d-flex justify-content-between"
          style={{
            color:
              winner === home
                ? "#D4AF37"
                : "#FFF",
            fontWeight:
              winner === home
                ? "bold"
                : "normal",
          }}
        >
          <span>{home}</span>

          {winner === home && (
            <span>✅</span>
          )}
        </div>

        <hr />

        <div
          className="d-flex justify-content-between"
          style={{
            color:
              winner === away
                ? "#D4AF37"
                : "#FFF",
            fontWeight:
              winner === away
                ? "bold"
                : "normal",
          }}
        >
          <span>{away}</span>

          {winner === away && (
            <span>✅</span>
          )}
        </div>

      </div>

    </div>

  );
}

export default BracketMatch;