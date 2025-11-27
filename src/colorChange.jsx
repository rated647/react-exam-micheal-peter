import { useState } from "react";
let colors = ["blue", "green", "black", "red", "orange"];

export default function ColorChanger() {
  const [color, setColor] = useState("lightgray");
  return (
    <div>
      <div style={{ width: 150, height: 150, backgroundColor: color }}></div>
      <button
        onClick={() =>
          setColor(colors[Math.floor(Math.random() * colors.length)])
        }
      >
        change color
      </button>
    </div>
  );
}
