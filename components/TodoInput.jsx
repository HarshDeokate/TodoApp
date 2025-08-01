import React, { useState } from "react";

const TodoInput = ({ addTodo }) => {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addTodo(input);
    setInput("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={input}
        placeholder="Add a todo..."
        onChange={(e) => setInput(e.target.value)}
      />
      <button type="submit">➕</button>
    </form>
  );
};

export default TodoInput;