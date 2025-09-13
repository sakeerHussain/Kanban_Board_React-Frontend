import React from "react";

const AddTask = () => {
  return (
    <form className="p-4 bg-white rounded-lg shadow-md flex gap-2">
      <input
        type="text"
        placeholder="Task title"
        // value={title}
        className="border p-2 rounded w-1/3"
      />

      <input type="text" className="border p-2 rounded w-1/2" />

      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Add Task
      </button>
    </form>
  );
};

export default AddTask;
