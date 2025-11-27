import React from "react";

import PropsNote from "./components/PropsNote";
import SimpleTextProp from "./components/SimpleTextProp";
import MultipleProps from "./components/MultipleProps";
import DestructureProps from "./components/DestructureProps";
import BooleanProp from "./components/BooleanProp";
import DefaultPropsExample from "./components/DefaultPropsExample";
import ListProps from "./components/ListProps";
import ObjectProps from "./components/ObjectProps";
import ConditionalProps from "./components/ConditionalProps";
import StyleProps from "./components/StyleProps";
import ButtonEventProps from "./components/ButtonEventProps";
import CardComponent from "./components/CardComponent";
import ParentChildComm from "./components/ParentChildComm";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>React Props Tasks (All in One Page)</h1>
      <hr />

      <PropsNote />
      <hr />

      <SimpleTextProp message="Hello from Props!" />
      <hr />

      <MultipleProps name="Vetri" age={22} />
      <hr />

      <DestructureProps name="Arun" city="Chennai" />
      <hr />

      <BooleanProp isStudent={true} />
      <hr />

      <DefaultPropsExample />
      <hr />

      <ListProps hobbies={["Music", "Cricket", "Coding"]} />
      <hr />

      <ObjectProps
        user={{
          name: "Ravi",
          email: "ravi@example.com",
          phone: "9876543210",
        }}
      />
      <hr />

      <ConditionalProps name="Kumar" />
      <hr />

      <StyleProps color="blue" />
      <hr />

      <ButtonEventProps alertMessage={() => alert("Button clicked da ma!")} />
      <hr />

      <CardComponent
        title="React Card"
        description="This is a reusable card component."
      />
      <hr />

      <ParentChildComm text1="Hello Child 1" text2="Hello Child 2" />
      <hr />
    </div>
  );
}

export default App;
