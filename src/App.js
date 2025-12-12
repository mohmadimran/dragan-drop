import React from "react";

const App = () => {
  const digits = ["0","1","2","3","4","5","6","7","8","9"];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Drag & Drop Digits</h1>

      <p>Drag the boxes to reorder the digits 0–9.</p>
      <p>Tip: Try reordering to make 0123456789 or reverse it!</p>

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {digits.map((d) => (
          <div
            key={d}
            className="digit"
            style={{
              width: "40px",
              height: "40px",
              border: "1px solid black",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              cursor: "grab",
              fontSize: "18px",
              fontWeight: "bold",
            }}
          >
            {d}
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
