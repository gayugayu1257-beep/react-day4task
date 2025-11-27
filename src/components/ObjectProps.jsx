// File: ObjectProps.jsx
function ObjectProps({ user }) {
  return (
    <div>
      <h2>8. Object Props</h2>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
    </div>
  );
}
export default ObjectProps;
