import React from "react";
import GreetingWithFunction from "./components/GreetingWithFunction";
import UserProfile from "./components/UserProfile";
import CustomButton from "./components/CustomButtonProps";

function App() {
  return (
    <>
      <GreetingWithFunction name="Bagus" />;
      <UserProfile
        age={25}
        address={{ street: "Jl. Merdeka", city: "Jakarta", zip: "12345" }}
      />
      <CustomButton size="medium" variant="primary" onClick={() => alert("Clicked!")}>
        Click Me
      </CustomButton>
    </>
  );
}

export default App;
