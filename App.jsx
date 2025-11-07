import { useState } from "react";
import Display from "./Display";

function FormExample() {
  // defining state variable
  const [user, setUser] = useState({
    username: "",
    standard: "",
    age: "",
    school: "",
    city: "",
  });

  // function to handle change in text fields
  function handleChange(event) {
    const { name, value } = event.target;
    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  // UI
  return (
    <div>
      <h2>Enter Student Details</h2>

      <label>Enter Name: </label>
      <input
        type="text"
        name="username"
        value={user.username}
        placeholder="Enter your name"
        onChange={handleChange}
      />
      <br />

      <label>Enter Standard: </label>
      <input
        type="text"
        name="standard"
        value={user.standard}
        placeholder="Enter standard"
        onChange={handleChange}
      />
      <br />

      <label>Enter Age: </label>
      <input
        type="number"
        name="age"
        value={user.age}
        placeholder="Enter age"
        onChange={handleChange}
      />
      <br />

      <label>Enter School: </label>
      <input
        type="text"
        name="school"
        value={user.school}
        placeholder="Enter school name"
        onChange={handleChange}
      />
      <br />

      <label>Enter City: </label>
      <input
        type="text"
        name="city"
        value={user.city}
        placeholder="Enter city"
        onChange={handleChange}
      />
      <br />

      <hr />
      {/* Send data to another component */}
      <Display data={user} />
    </div>
  );
}

export default FormExample;
