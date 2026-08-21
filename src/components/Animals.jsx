import React from "react";

export default function Animals() {
  let animals = ["dog", "cat", "Horse"];
  return (
    <div>
      <ol>
        {animals.map((animal) => (
          <li>{animal}</li>
        ))}
      </ol>
    </div>
  );
}
