import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import KanbanBoard from "../components/KanbanBoard";

export default function Dashboard() {
  const [tasks, setTasks] = useState({
    pending: [],
    "in-progress": [],
    completed: []
  });

  const fetchTasks = async () => {
    const res = await api.get("/tasks");
    const grouped = { pending: [], "in-progress": [], completed: [] };

    res.data.forEach(task => {
      grouped[task.status].push(task);
    });

    setTasks(grouped);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const onDragEnd = async (result) => {
    if (!result.destination) return;

    const status = result.destination.droppableId;
    const taskId = result.draggableId;

    await api.put(`/tasks/${taskId}`, { status });
    fetchTasks();
  };

  return (
    <>
      <Navbar />
      <div className="p-4">
        <KanbanBoard tasks={tasks} onDragEnd={onDragEnd} />
      </div>
    </>
  );
}
