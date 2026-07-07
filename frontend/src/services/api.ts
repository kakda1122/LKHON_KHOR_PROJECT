// Use relative URL so Vite proxy handles the request (avoids CORS issues)
const API_URL = 'http://localhost:3000';

function getToken(): string | null {
  try {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    return user.token || null;
  } catch { return null; }
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_URL}${endpoint}`, { ...options, headers, mode: 'cors' });
  
  // Try to parse as JSON first
  let data: any;
  try {
    data = await res.json();
  } catch {
    const text = await res.text();
    throw new Error(text || `HTTP ${res.status}`);
  }

  if (!res.ok) {
    throw new Error(data.message || data.error || `Login failed (${res.status})`);
  }
  return data;
}

// Auth
export const authApi = {
  login: (email: string, password: string) =>
    request<{ id: number; email: string; name: string; role: string; token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  register: (name: string, email: string, password: string) =>
    request<{ id: number; email: string; name: string; role: string; token: string }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    }),
  profile: () => request<{ id: number; email: string; name: string; role: string }>('/auth/profile'),
  getAllUsers: () => request<any[]>('/auth/users'),
};

// Products
export const productApi = {
  getAll: (category?: string) =>
    request<any[]>(`/products${category ? `?category=${category}` : ''}`),
  getAllAdmin: () => request<any[]>('/products/admin/all'),
  getOne: (id: number) => request<any>(`/products/${id}`),
  create: (data: any) =>
    request<any>('/products', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: number, data: any) =>
    request<any>(`/products/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  delete: (id: number) =>
    request<void>(`/products/${id}`, { method: 'DELETE' }),
};

// Cart
export const cartApi = {
  get: () => request<any[]>('/cart'),
  add: (productId: number, qty: number = 1) =>
    request<any>('/cart/add', { method: 'POST', body: JSON.stringify({ productId, qty }) }),
  updateQty: (productId: number, qty: number) =>
    request<any>('/cart/update', { method: 'PATCH', body: JSON.stringify({ productId, qty }) }),
  remove: (productId: number) =>
    request<void>(`/cart/remove/${productId}`, { method: 'DELETE' }),
  clear: () => request<void>('/cart/clear', { method: 'DELETE' }),
};

// Orders
export const orderApi = {
  create: (shippingAddress: string, phone: string, paymentMethod: string) =>
    request<any>('/orders', {
      method: 'POST',
      body: JSON.stringify({ shippingAddress, phone, paymentMethod }),
    }),
  getMyOrders: () => request<any[]>('/orders/my'),
  getAll: () => request<any[]>('/orders'),
  getOne: (id: number) => request<any>(`/orders/${id}`),
  updateStatus: (id: number, status: string) =>
    request<any>(`/orders/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
};

// Enrollments
export const enrollmentApi = {
  create: (data: { studentName: string; studentAge: number; phone?: string; email?: string; duration: string; notes?: string }) =>
    request<any>('/enrollments', { method: 'POST', body: JSON.stringify(data) }),
  getMy: () => request<any[]>('/enrollments/my'),
  getAll: () => request<any[]>('/enrollments'),
  getOne: (id: number) => request<any>(`/enrollments/${id}`),
  updateStatus: (id: number, status: string) =>
    request<any>(`/enrollments/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  markAttendance: (id: number, date: string, present: boolean, notes?: string) =>
    request<any>(`/enrollments/${id}/attendance`, {
      method: 'POST',
      body: JSON.stringify({ date, present, notes }),
    }),
  getAttendance: (id: number) => request<any[]>(`/enrollments/${id}/attendance`),
};