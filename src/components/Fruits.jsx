import React from "react";
import Fruit from './Fruit';

export default function Fruits() {
  let fruits = [
    { name: "Apple", price: "100" },
    { name: "Mango", price: "120" },
    { name: "Orange", price: "80" },
  ]
  return 
    <div>
      {fruits.map(fruit => (
        <Fruit name={fruit.name} price={fruit.price}/>
      ))}
  </div>
}
