import React from "react";

const TaskCard = ({ title, description }) => {
  return (
    <div className="bg-white p-3 rounded-lg shadow hover:shadow-lg transition">
      <h3 className="font-medium text-gray-800">{title}</h3>
      <p className="text-sm text-gray-500">{description}</p>
    </div>
  );
};

export default TaskCard;
