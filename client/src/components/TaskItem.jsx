import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { updateTask, deleteTask, fetchTasks } from '../redux/taskSlice';
import TaskDetail from './TaskDetail';

export default function TaskItem({ task }) {
  const dispatch = useDispatch();
  const [showDetails, setShowDetails] = useState(false);

  const handleStatusChange = async (newStatus) => {
    await dispatch(updateTask({
      id: task._id,
      updates: { status: newStatus }
    }));
    dispatch(fetchTasks());
  };

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this task?')) {
      await dispatch(deleteTask(task._id));
      dispatch(fetchTasks());
    }
  };

  const statusColors = {
    'todo': 'bg-gray-200 text-gray-800',
    'in-progress': 'bg-yellow-200 text-yellow-800',
    'done': 'bg-green-200 text-green-800'
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900">{task.title}</h3>
          <p className="text-gray-600 text-sm">{task.description}</p>
          <div className="mt-2 flex gap-2 items-center">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[task.status]}`}>
              {task.status}
            </span>
            <span className="text-xs text-gray-500">
              Due: {new Date(task.dueDate).toLocaleDateString()}
            </span>
          </div>
        </div>
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="text-blue-600 hover:text-blue-800 font-semibold"
        >
          {showDetails ? 'Hide' : 'Details'}
        </button>
      </div>

      {showDetails && (
        <TaskDetail
          task={task}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}