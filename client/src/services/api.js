const API_BASE = '/api';

/**
 * Custom fetch wrapper handling JSON parsing & error extraction
 */
async function fetchJson(url, options = {}) {
  const defaultHeaders = {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  };

  const response = await fetch(`${API_BASE}${url}`, {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers
    }
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const errorMsg = data.error || data.message || `HTTP error ${response.status}`;
    const err = new Error(errorMsg);
    err.status = response.status;
    err.details = data.details || data;
    throw err;
  }

  return data;
}

export const api = {
  // Tickets
  getTickets: (params = {}) => {
    const searchParams = new URLSearchParams();
    if (params.q) searchParams.append('q', params.q);
    if (params.status) searchParams.append('status', params.status);
    if (params.priority) searchParams.append('priority', params.priority);
    if (params.assigned_to) searchParams.append('assigned_to', params.assigned_to);

    const queryString = searchParams.toString();
    return fetchJson(`/tickets${queryString ? `?${queryString}` : ''}`);
  },

  getTicketById: (id) => fetchJson(`/tickets/${id}`),

  createTicket: (ticketData) =>
    fetchJson('/tickets', {
      method: 'POST',
      body: JSON.stringify(ticketData)
    }),

  updateTicket: (id, updates) =>
    fetchJson(`/tickets/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    }),

  updateTicketStatus: (id, status) =>
    fetchJson(`/tickets/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    }),

  // Comments
  getComments: (ticketId) => fetchJson(`/tickets/${ticketId}/comments`),

  addComment: (ticketId, commentData) =>
    fetchJson(`/tickets/${ticketId}/comments`, {
      method: 'POST',
      body: JSON.stringify(commentData)
    }),

  // Users
  getUsers: () => fetchJson('/users')
};
