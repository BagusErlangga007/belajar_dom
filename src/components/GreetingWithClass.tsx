import React from "react";
type GreetingWithClassProps = {
  name?: string;
};

class GreetingWithClass extends React.Component<GreetingWithClassProps> {
  // Default props, jika `name` tidak diberikan saat komponen dipanggil
  static defaultProps = {
    name: "John",
  };

  render() {
    return <h1>Hello, {this.props.name}</h1>;
  }
}
export default GreetingWithClass;
