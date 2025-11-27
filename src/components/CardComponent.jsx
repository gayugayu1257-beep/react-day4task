// File: CardComponent.jsx
function CardComponent({ title, description }) {
  return (
    <div style={{ border: "1px solid gray", padding: "10px", width: "250px" }}>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
export default CardComponent;
