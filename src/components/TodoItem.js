import React from "react";
import { useDispatch } from "react-redux";
import { toggleTask, deleteTask } from "../redux/actions";

function TodoItem({ task }) {
  const dispatch = useDispatch();

  return (
    <div style={{ margin: "10px" }}>
      <span
        onClick={() => dispatch(toggleTask(task.id))}
        style={{
          textDecoration: task.completed ? "line-through" : "none",
          cursor: "pointer",
          marginRight: "10px"
        }}
      >
        {task.text}
      </span>

      <button onClick={() => dispatch(deleteTask(task.id))}>
        Delete
      </button>
    </div>
  );
}

export default TodoItem;