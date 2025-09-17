import React from "react";

function App() {
  return <GreetingWithClass name="Bagus" />;
}
type GreetingWithClassProps = {
  name?: string;
};

export class GreetingWithClass extends React.Component<GreetingWithClassProps> {
  // Default props, jika `name` tidak diberikan saat komponen dipanggil
  static defaultProps = {
    name: "John",
  };

  render() {
    return <h1>Hello, {this.props.name}</h1>;
  }
}
export default App;
