import React, { useState, useEffect } from 'react';
import { Plus, ShoppingCart, Trash2 } from 'lucide-react';
import { api } from '../../utils/api';
import ShoppingListModal from './ShoppingListModal';
import ShoppingItemsModal from './ShoppingItemsModal';

const ShoppingLists = () => {
  const [lists, setLists] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showItemsModal, setShowItemsModal] = useState(false);
  const [selectedList, setSelectedList] = useState(null);
  const [loading, setLoading] = useState(true);
  // at top with other state
  const [deletingId, setDeletingId] = useState(null);



  useEffect(() => {
    fetchLists();
  }, []);

  const fetchLists = async () => {
    try {
      const data = await api.getShoppingLists();
      setLists(data);
    } catch (error) {
      console.error('Failed to fetch shopping lists:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleListCreated = (newList) => {
    setLists(prev => [newList, ...prev]);
    setShowCreateModal(false);
  };
  const handleDeleteList = async (id) => {
    if (!confirm('Delete this list and its items?')) return;
    try {
      setDeletingId(id);
      await api.deleteShoppingList(id);
      setLists(prev => prev.filter(l => l.id !== id));
    } catch (err) {
      console.error('Failed to delete list:', err);
      alert('Could not delete the list. Please try again.');
    } finally {
      setDeletingId(null);
    }
  };
  const handleViewItems = (list) => {
    setSelectedList(list);
    setShowItemsModal(true);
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
          <ShoppingCart className="h-6 w-6 text-green-600" />
          <h1 className="text-2xl font-bold text-gray-900">Shopping Lists</h1>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-150"
        >
          <Plus className="h-4 w-4 mr-2" />
          New List
        </button>
      </div>

      {/* Lists Grid */}
      {lists.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lists.map(list => (
            <div
              key={list.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-150"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 truncate">
                    {list.name}
                  </h3>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleDeleteList(list.id)}
                      disabled={deletingId === list.id}
                      className="text-gray-400 hover:text-red-600 transition-colors duration-150 disabled:opacity-50"
                      title="Delete list"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>

                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>Total items:</span>
                    <span className="font-medium">{list.totalItems || 0}</span>
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>Completed:</span>
                    <span className="font-medium">{list.completedItems || 0}</span>
                  </div>

                  {list.totalItems > 0 && (
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full transition-all duration-300"
                        style={{
                          width: `${((list.completedItems || 0) / list.totalItems) * 100}%`
                        }}
                      />
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-4 border-t">
                  <button
                    onClick={() => handleViewItems(list)}
                    className="w-full px-4 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors duration-150"
                  >
                    View Items
                  </button>
                </div>

                {list.firstName && (
                  <div className="mt-3 text-xs text-gray-500">
                    Created by {list.firstName} {list.lastName}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <ShoppingCart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No shopping lists yet</h3>
          <p className="text-gray-600 mb-6">Create your first shopping list to get started.</p>
          <button
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-150"
          >
            <Plus className="h-4 w-4 mr-2" />
            Create List
          </button>
        </div>
      )}

      {/* Modals */}
      {showCreateModal && (
        <ShoppingListModal
          onClose={() => setShowCreateModal(false)}
          onListCreated={handleListCreated}
        />
      )}

      {showItemsModal && selectedList && (
        <ShoppingItemsModal
          list={selectedList}
          onClose={() => {
            setShowItemsModal(false);
            setSelectedList(null);
            fetchLists(); // Refresh to update progress
          }}
        />
      )}
    </div>
  );
};

export default ShoppingLists;