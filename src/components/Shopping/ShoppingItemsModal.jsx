import React, { useState, useEffect } from 'react';
import { X, Plus, Check, ShoppingCart } from 'lucide-react';
import { api } from '../../utils/api';

const ShoppingItemsModal = ({ list, onClose }) => {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState('');
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    fetchItems();
  }, [list.id]);

  const fetchItems = async () => {
    try {
      const data = await api.getShoppingListItems(list.id);
      setItems(data);
    } catch (error) {
      console.error('Failed to fetch items:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!newItem.trim()) return;

    setAdding(true);
    try {
      const item = await api.addShoppingItem(list.id, { item: newItem.trim() });
      if (!item.error) {
        setItems(prev => [...prev, item]);
        setNewItem('');
      }
    } catch (error) {
      console.error('Failed to add item:', error);
    } finally {
      setAdding(false);
    }
  };

  const handleToggleItem = async (item) => {
    try {
      const newCompleted = item.completed === 1 ? 0 : 1;
      await api.toggleShoppingItem(item.id, newCompleted);
      setItems(prev =>
        prev.map(i =>
          i.id === item.id ? { ...i, completed: newCompleted } : i
        )
      );
    } catch (error) {
      console.error('Failed to toggle item:', error);
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
          <div className="flex items-center justify-center">
            <div className="w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center space-x-2">
            <ShoppingCart className="h-5 w-5 text-green-600" />
            <h2 className="text-lg font-semibold text-gray-900">{list.name}</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors duration-150"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6">
          {/* Add Item Form */}
          <form onSubmit={handleAddItem} className="mb-6">
            <div className="flex space-x-2">
              <input
                type="text"
                value={newItem}
                onChange={(e) => setNewItem(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-green-500 focus:border-green-500"
                placeholder="Add new item..."
              />
              <button
                type="submit"
                disabled={adding || !newItem.trim()}
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150"
              >
                {adding ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Plus className="h-5 w-5" />
                )}
              </button>
            </div>
          </form>

          {/* Items List */}
          {items.length > 0 ? (
            <div className="space-y-2">
              {items.map(item => (
                <div
                  key={item.id}
                  className={`flex items-center space-x-3 p-3 rounded-lg border transition-all duration-150 ${
                    item.completed === 1
                      ? 'bg-green-50 border-green-200'
                      : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  <button
                    onClick={() => handleToggleItem(item)}
                    className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors duration-150 ${
                      item.completed === 1
                        ? 'bg-green-500 border-green-500'
                        : 'border-gray-300 hover:border-green-400'
                    }`}
                  >
                    {item.completed === 1 && <Check className="h-3 w-3 text-white" />}
                  </button>
                  <span
                    className={`flex-1 transition-all duration-150 ${
                      item.completed === 1
                        ? 'text-gray-500 line-through'
                        : 'text-gray-900'
                    }`}
                  >
                    {item.item}
                  </span>
                  {item.firstName && (
                    <span className="text-xs text-gray-500">
                      by {item.firstName}
                    </span>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <ShoppingCart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No items in this list yet.</p>
              <p className="text-sm text-gray-500">Add your first item above to get started!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShoppingItemsModal;