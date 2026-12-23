
import React from "react";

const TodoList = ({ todos, handleComplete }) => {
  return (
    <div>
      <h2>Todo List</h2>

      {todos.map((todo) => (
        <div key={todo.id}>
          <span>
            {todo.title} - {todo.completed ? "Completed" : "Pending"}
          </span>

          {!todo.completed && (
            <button onClick={() => handleComplete(todo.id)}>
              Complete
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default TodoList;
