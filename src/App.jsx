import React from "react";
import Board from "./features/Board";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold text-center py-6">Kanban Board</h1>

      <Board />
    </div>
  );
};

export default App;
