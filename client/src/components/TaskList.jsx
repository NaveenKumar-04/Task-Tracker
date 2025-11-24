import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTasks, setFilter, selectFilteredTasks } from '../redux/taskSlice';
import TaskItem from './TaskItem';
import AddTaskForm from './AddTaskForm';

export default function TaskList() {
  const dispatch = useDispatch();
  const { items, status, filter } = useSelector(state => state.tasks);
  const filteredTasks = useSelector(selectFilteredTasks);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Task Tracker</h1>

        <button
          onClick={() => setShowForm(!showForm)}
          className="mb-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          {showForm ? 'Cancel' : 'Add New Task'}
        </button>

        {showForm && <AddTaskForm onTaskAdded={() => setShowForm(false)} />}

        <div className="mb-6 flex gap-4">
          <button
            onClick={() => dispatch(setFilter('all'))}
            className={`px-4 py-2 rounded-lg transition ${
              filter === 'all' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'
            }`}
          >
            All Tasks
          </button>
          <button
            onClick={() => dispatch(setFilter('assigned'))}
            className={`px-4 py-2 rounded-lg transition ${
              filter === 'assigned' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'
            }`}
          >
            Assigned to Me
          </button>
          <button
            onClick={() => dispatch(setFilter('completed'))}
            className={`px-4 py-2 rounded-lg transition ${
              filter === 'completed' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'
            }`}
          >
            Completed
          </button>
        </div>

        <div className="space-y-4">
          {status === 'loading' && <p>Loading tasks...</p>}
          {status === 'failed' && <p className="text-red-600">Error loading tasks</p>}
          {filteredTasks.length === 0 ? (
            <p className="text-gray-500">No tasks found</p>
          ) : (
            filteredTasks.map(task => (
              <TaskItem key={task._id} task={task} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}