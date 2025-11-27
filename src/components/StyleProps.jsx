// File: StyleProps.jsx
function StyleProps({ color }) {
  return (
    <div>
      <h2>10. Inline Styling with Props</h2>
      <p style={{ color: color }}>This text uses color passed as props.</p>
    </div>
  );
}
export default StyleProps;
