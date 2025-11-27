// File: ListProps.jsx
function ListProps({ hobbies }) {
  return (
    <div>
      <h2>7. List Rendering with Props</h2>
      <ul>
        {hobbies.map((hobby, index) => (
          <li key={index}>{hobby}</li>
        ))}
      </ul>
    </div>
  );
}
export default ListProps;
