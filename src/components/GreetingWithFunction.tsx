import React from "react";

type GreetingWithFunctionProps = {
  name?: string;
};

export const GreetingWithFunction: React.FC<GreetingWithFunctionProps> = ({
  name = "John",
}) => {
  return <h1>Hello, {name}</h1>;
};
export default GreetingWithFunction;
