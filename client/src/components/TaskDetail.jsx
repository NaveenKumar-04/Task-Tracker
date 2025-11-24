export default function TaskDetail({ task, onStatusChange, onDelete }) {
  return (
    <div className="mt-4 pt-4 border-t border-gray-200">
      <div className="mb-4">
        <p className="text-sm font-semibold text-gray-700 mb-2">Change Status:</p>
        <div className="flex gap-2">
          <button
            onClick={() => onStatusChange('todo')}
            className={`px-3 py-1 text-sm rounded ${
              task.status === 'todo'
                ? 'bg-gray-600 text-white'
                : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
            }`}
          >
            To Do
          </button>
          <button
            onClick={() => onStatusChange('in-progress')}
            className={`px-3 py-1 text-sm rounded ${
              task.status === 'in-progress'
                ? 'bg-yellow-600 text-white'
                : 'bg-yellow-200 text-yellow-800 hover:bg-yellow-300'
            }`}
          >
            In Progress
          </button>
          <button
            onClick={() => onStatusChange('done')}
            className={`px-3 py-1 text-sm rounded ${
              task.status === 'done'
                ? 'bg-green-600 text-white'
                : 'bg-green-200 text-green-800 hover:bg-green-300'
            }`}
          >
            Done
          </button>
        </div>
      </div>

      <button
        onClick={onDelete}
        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
      >
        Delete Task
      </button>
    </div>
  );
}