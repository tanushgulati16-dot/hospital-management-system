const API_URL = '/api/hospitals';

export const hospitalService = {
  // 1. READ (Get all)
  async getAll() {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Failed to fetch hospitals');
    return response.json();
  },

  // 2. CREATE (Post new)
  async create(hospitalData) {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(hospitalData)
    });
    if (!response.ok) throw new Error('Failed to create hospital');
    return response.json();
  },

  // 3. UPDATE (Put data)
  async update(id, hospitalData) {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(hospitalData)
    });
    if (!response.ok) throw new Error('Failed to update hospital');
    return response.json();
  },

  // 4. DELETE
  async delete(id) {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Failed to delete hospital');
  }
};

