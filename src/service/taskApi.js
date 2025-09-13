import { serverURL } from "./baseURL";
import commonApi from "./commonApi";

// Fetch all tasks
export const getAllTasks = async () => {
  return await commonApi("get", `${serverURL}/tasks`, "");
};

// Create a new task
export const creaeTask = async (task) => {
  return await commonApi("post", `${serverURL}/tasks`, task);
};

// Update a task
export const updateTask = async (id, updates) => {
  return await commonApi("patch", `${serverURL}/tasks/${id}`);
};

// Delete a task
export const deleteTask = async (id) => {
  return await commonApi("delete", `${serverURL}/tasks/${id}`);
};
