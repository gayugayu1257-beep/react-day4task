// File: ParentChildComm.jsx

function ChildA({ text }) {
  return <p>Child A: {text}</p>;
}

function ChildB({ text }) {
  return <p>Child B: {text}</p>;
}

function ParentChildComm({ text1, text2 }) {
  return (
    <div>
      <h2>13. Parent to Child Communication</h2>
      <ChildA text={text1} />
      <ChildB text={text2} />
    </div>
  );
}

export default ParentChildComm;
