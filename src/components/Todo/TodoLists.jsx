import React, { useState, useEffect } from 'react';
import { Plus, CheckSquare, Clock, User } from 'lucide-react';
import { api } from '../../utils/api';

const TodoLists = () => {
  const [lists, setLists] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLists();
  }, []);

  const fetchLists = async () => {
    try {
      const data = await api.getTodoLists();
      setLists(data);
    } catch (error) {
      console.error('Failed to fetch todo lists:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <CheckSquare className="h-6 w-6 text-purple-600" />
          <h1 className="text-2xl font-bold text-gray-900">To-Do Lists</h1>
        </div>
        <button className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-150">
          <Plus className="h-4 w-4 mr-2" />
          New List
        </button>
      </div>

      {/* Coming Soon Message */}
      <div className="text-center py-12">
        <CheckSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">To-Do Lists Coming Soon</h3>
        <p className="text-gray-600 mb-6">
          The to-do lists feature is currently being developed. You can manage your shopping lists for now.
        </p>
        <div className="space-y-4">
          <div className="bg-white rounded-lg shadow-sm p-6 max-w-md mx-auto">
            <h4 className="font-medium text-gray-900 mb-3">Planned Features:</h4>
            <ul className="text-sm text-gray-600 space-y-2 text-left">
              <li className="flex items-center">
                <CheckSquare className="h-4 w-4 mr-2 text-purple-600" />
                Create multiple to-do lists
              </li>
              <li className="flex items-center">
                <User className="h-4 w-4 mr-2 text-purple-600" />
                Assign tasks to family members
              </li>
              <li className="flex items-center">
                <Clock className="h-4 w-4 mr-2 text-purple-600" />
                Set due dates and priorities
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TodoLists;