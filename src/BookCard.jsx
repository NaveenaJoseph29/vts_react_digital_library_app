import React from "react";

function BookCard({ title, author, genre, isAvailable }) {
  const labelStyle = {
    color: isAvailable ? "green" : "red",
    fontWeight: "bold",
  };

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "15px",
        width: "200px",
        textAlign: "left",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      }}
    >
      <h3>{title}</h3>
      <p><strong>Author:</strong> {author}</p>
      <p><strong>Genre:</strong> {genre}</p>
      <p style={labelStyle}>
        {isAvailable ? "In Stock" : "Checked Out"}
      </p>
    </div>
  );
}

export default BookCard;
