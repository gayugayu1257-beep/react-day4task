// File: DefaultPropsExample.jsx
function DefaultPropsExample({ name = "Guest" }) {
  return (
    <div>
      <h2>6. Default Props</h2>
      <p>Welcome, {name}</p>
    </div>
  );
}
export default DefaultPropsExample;
