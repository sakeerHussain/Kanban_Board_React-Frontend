import Column from "./Column.jsx";
import TaskCard from "../components/TaskCard";


import { getAllTasks } from "../service/taskApi.js";
import { useEffect, useState } from "react";
import AddTask from "../components/AddTask.jsx";

const Board = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await getAllTasks();
        // console.log(response);
        setTasks(response.data);
      } catch (error) {
        console.error("Error fetching tasks:", error);
      }
    };
    fetchTasks();
  }, []);

  //Function to filter tasks by status
  const getTasksByStatus = (status) =>
    tasks.filter((task) => task.status === status);

  return (
    <div className="flex flex-col md:flex-row gap-4 p-6">
       <AddTask />
      <Column title="To-Do">
        {getTasksByStatus("todo").map((task) => (
          <TaskCard
            key={task.id}
            title={task.title}
            description={task.description}
          />
        ))}
      </Column>

      <Column title="In progress">
        {getTasksByStatus("in-progress").map((task) => (
          <TaskCard
            key={task.id}
            title={task.title}
            description={task.description}
          />
        ))}
      </Column>

      <Column title="Done">
        {getTasksByStatus("done").map((task) => (
          <TaskCard
            key={task.id}
            title={task.title}
            description={task.description}
          />
        ))}
      </Column>
    </div>
  );
};

export default Board;
