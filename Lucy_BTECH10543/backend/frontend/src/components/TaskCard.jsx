export default function TaskCard({ task }) {
  return (
    <div className="bg-white p-3 rounded shadow mb-2">
      <h3 className="font-semibold">{task.title}</h3>
      <p className="text-sm text-gray-600">{task.description}</p>
      <p className="text-xs text-gray-400">
        Due: {new Date(task.due_date).toLocaleDateString()}
      </p>
    </div>
  );
}
