import React, { useState } from "react";

function Input() {
  const [name, setName] = useState({ firstname: "", lastname: "" });
  function handleSubmit(e) {
    e.preventDefault(); // Prevents the default form submission behavior & the values shouldn't be refreshed ans lost when we clcik the submit
    console.log(name);
  }
  return (
    <div>
      <input
        onChange={(e) => setName({ ...name, firstname: e.target.value })}
        type="text"
        value={name.firstname}
      />
      <input
        onChange={(e) => setName({ ...name, lastname: e.target.value })}
        type="text"
        value={name.lastname}
      />
      <button onClick={(e)=>handleSubmit(e)}>submit</button>
      <h1>
        {name.firstname} {name.lastname}
      </h1>
    </div>
  );
}

export default Input;
