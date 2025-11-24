import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createTask, fetchTasks } from '../redux/taskSlice';

export default function AddTaskForm({ onTaskAdded }) {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    assigneeId: 'me',
    dueDate: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.title && formData.description && formData.dueDate) {
      await dispatch(createTask(formData));
      dispatch(fetchTasks());
      setFormData({
        title: '',
        description: '',
        assigneeId: 'me',
        dueDate: ''
      });
      onTaskAdded();
    } else {
      alert('Please fill all fields');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow mb-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <input
          type="text"
          name="title"
          placeholder="Task Title"
          value={formData.title}
          onChange={handleChange}
          className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          required
        />
        <input
          type="date"
          name="dueDate"
          value={formData.dueDate}
          onChange={handleChange}
          className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          required
        />
      </div>
      <textarea
        name="description"
        placeholder="Task Description"
        value={formData.description}
        onChange={handleChange}
        className="w-full mt-4 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
        rows="3"
        required
      ></textarea>
      <select
        name="assigneeId"
        value={formData.assigneeId}
        onChange={handleChange}
        className="w-full mt-4 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
      >
        <option value="me">Assign to Me</option>
        <option value="john">John Doe</option>
        <option value="jane">Jane Smith</option>
      </select>
      <button
        type="submit"
        className="w-full mt-4 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold"
      >
        Create Task
      </button>
    </form>
  );
}