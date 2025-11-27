// File: ConditionalProps.jsx
function ConditionalProps({ name }) {
  return (
    <div>
      <h2>9. Conditional Rendering with Props</h2>
      <p>{name ? `Welcome, ${name}` : "Welcome, Guest"}</p>
    </div>
  );
}
export default ConditionalProps;
