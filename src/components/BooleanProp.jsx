// File: BooleanProp.jsx
function BooleanProp({ isStudent }) {
  return (
    <div>
      <h2>5. Boolean Prop</h2>
      <p>{isStudent ? "Student" : "Not a Student"}</p>
    </div>
  );
}
export default BooleanProp;
