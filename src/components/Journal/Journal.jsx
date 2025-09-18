import React, { useState, useEffect } from 'react';
import { Plus, BookOpen, Camera, Heart } from 'lucide-react';
import { api } from '../../utils/api';
import JournalEntryModal from './JournalEntryModal';

const Journal = () => {
  const [entries, setEntries] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEntries();
  }, []);

  const fetchEntries = async () => {
    try {
      const data = await api.getJournalEntries();
      setEntries(data);
    } catch (error) {
      console.error('Failed to fetch journal entries:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEntryCreated = (newEntry) => {
    setEntries(prev => [newEntry, ...prev]);
    setShowCreateModal(false);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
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
          <BookOpen className="h-6 w-6 text-orange-600" />
          <h1 className="text-2xl font-bold text-gray-900">Family Journal</h1>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors duration-150"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Entry
        </button>
      </div>

      {/* Entries */}
      {entries.length > 0 ? (
        <div className="space-y-6">
          {entries.map(entry => (
            <article key={entry.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-gray-900">{entry.title}</h2>
                  <div className="flex items-center text-sm text-gray-500">
                    <Heart className="h-4 w-4 mr-1" />
                    <span>{entry.firstName} {entry.lastName}</span>
                  </div>
                </div>

                {entry.photo && (
                  <div className="mb-4">
                    <img
                      src={`http://localhost:3001/uploads/${entry.photo}`}
                      alt="Journal entry"
                      className="w-full h-64 object-cover rounded-lg"
                    />
                  </div>
                )}

                <div className="prose max-w-none">
                  <p className="text-gray-700 whitespace-pre-wrap">{entry.content}</p>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100">
                  <time className="text-sm text-gray-500">
                    {formatDate(entry.createdAt)}
                  </time>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No journal entries yet</h3>
          <p className="text-gray-600 mb-6">Start documenting your family's memories and moments.</p>
          <button
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors duration-150"
          >
            <Plus className="h-4 w-4 mr-2" />
            Create First Entry
          </button>
        </div>
      )}

      {/* Create Entry Modal */}
      {showCreateModal && (
        <JournalEntryModal
          onClose={() => setShowCreateModal(false)}
          onEntryCreated={handleEntryCreated}
        />
      )}
    </div>
  );
};

export default Journal;