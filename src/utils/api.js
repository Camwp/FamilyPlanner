const API_BASE_URL = 'https://casualhorizons.com:3008/api';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` })
  };
};

const getAuthHeadersMultipart = () => {
  const token = localStorage.getItem('token');
  return {
    ...(token && { Authorization: `Bearer ${token}` })
  };
};

export const api = {
  // Auth endpoints
  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(credentials)
    });
    return response.json();
  },

  register: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/register`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(userData)
    });
    return response.json();
  },

  // Calendar endpoints
  getCalendarEvents: async () => {
    const response = await fetch(`${API_BASE_URL}/calendar/events`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },

  createCalendarEvent: async (event) => {
    const response = await fetch(`${API_BASE_URL}/calendar/events`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(event)
    });
    return response.json();
  },

  // Shopping lists endpoints
  getShoppingLists: async () => {
    const response = await fetch(`${API_BASE_URL}/shopping-lists`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },

  createShoppingList: async (list) => {
    const response = await fetch(`${API_BASE_URL}/shopping-lists`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(list)
    });
    return response.json();
  },

  getShoppingListItems: async (listId) => {
    const response = await fetch(`${API_BASE_URL}/shopping-lists/${listId}/items`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },

  addShoppingItem: async (listId, item) => {
    const response = await fetch(`${API_BASE_URL}/shopping-lists/${listId}/items`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(item)
    });
    return response.json();
  },

  toggleShoppingItem: async (itemId, completed) => {
    const response = await fetch(`${API_BASE_URL}/shopping-items/${itemId}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ completed })
    });
    return response.json();
  },
  deleteShoppingList: async (listId) => {
    const response = await fetch(`${API_BASE_URL}/shopping-lists/${listId}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    if (!response.ok) {
      const msg = await response.text();
      throw new Error(msg || 'Delete failed');
    }
    return response.json();
  },

  // Todo lists endpoints
  getTodoLists: async () => {
    const response = await fetch(`${API_BASE_URL}/todo-lists`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },

  createTodoList: async (list) => {
    const response = await fetch(`${API_BASE_URL}/todo-lists`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(list)
    });
    return response.json();
  },

  getTodoListItems: async (listId) => {
    const response = await fetch(`${API_BASE_URL}/todo-lists/${listId}/items`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },

  addTodoItem: async (listId, item) => {
    const response = await fetch(`${API_BASE_URL}/todo-lists/${listId}/items`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(item)
    });
    return response.json();
  },

  // Journal endpoints
  getJournalEntries: async () => {
    const response = await fetch(`${API_BASE_URL}/journal`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },

  createJournalEntry: async (formData) => {
    const response = await fetch(`${API_BASE_URL}/journal`, {
      method: 'POST',
      headers: getAuthHeadersMultipart(),
      body: formData
    });
    return response.json();
  },

  // Family members
  getFamilyMembers: async () => {
    const response = await fetch(`${API_BASE_URL}/family-members`, {
      headers: getAuthHeaders()
    });
    return response.json();
  }
};