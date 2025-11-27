import { useState } from "react";

export default function Form() {
  const [name, setName] = useState("");
  const [savedName, setSavedName] = useState("");

  function handleSubmit() {
    setSavedName(name);
  }
  return (
    <div>
      <input
        type="text"
        placeholder="type your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={handleSubmit}>submit</button>

      {savedName && <p>Hello, {savedName}!</p>}
    </div>
  );
}
