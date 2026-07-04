/**
 * Client-side API Client for Konkan Cashew ERP
 */

const API_BASE = '/api';

export function getAuthToken(): string | null {
  return localStorage.getItem('cashew_erp_token');
}

export function setAuthToken(token: string | null) {
  if (token) {
    localStorage.setItem('cashew_erp_token', token);
  } else {
    localStorage.removeItem('cashew_erp_token');
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getAuthToken();
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let errMsg = 'Something went wrong';
    try {
      const errorJson = await response.json();
      errMsg = errorJson.error || errMsg;
    } catch {
      errMsg = response.statusText || errMsg;
    }
    throw new Error(errMsg);
  }

  // Handle No Content response or 211 created
  if (response.status === 204) {
    return {} as T;
  }

  return response.json() as Promise<T>;
}

export const api = {
  // Auth
  login: (username: string, role: string) => 
    request<{ user: any; token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, role }),
    }),
  
  getMe: () => request<{ user: any }>('/auth/me'),

  // Workers
  getWorkers: () => request<any[]>('/workers'),
  addWorker: (worker: any) => request<any>('/workers', {
    method: 'POST',
    body: JSON.stringify(worker),
  }),
  updateWorker: (id: string, updated: any) => request<any>(`/workers/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updated),
  }),
  deleteWorker: (id: string) => request<any>(`/workers/${id}`, {
    method: 'DELETE',
  }),

  // Distributions
  getDistributions: () => request<any[]>('/distributions'),
  addDistribution: (dist: any) => request<any>('/distributions', {
    method: 'POST',
    body: JSON.stringify(dist),
  }),

  // Collections
  getCollections: () => request<any[]>('/collections'),
  addCollection: (col: any) => request<any>('/collections', {
    method: 'POST',
    body: JSON.stringify(col),
  }),

  // Stocks
  getStock: () => request<any[]>('/stock'),
  getStockMovements: () => request<any[]>('/stock/movements'),

  // Suppliers
  getSuppliers: () => request<any[]>('/suppliers'),
  addSupplier: (sup: any) => request<any>('/suppliers', {
    method: 'POST',
    body: JSON.stringify(sup),
  }),
  getSupplierPurchases: () => request<any[]>('/suppliers/purchases'),
  addSupplierPurchase: (pur: any) => request<any>('/suppliers/purchases', {
    method: 'POST',
    body: JSON.stringify(pur),
  }),

  // Customers
  getCustomers: () => request<any[]>('/customers'),
  addCustomer: (cus: any) => request<any>('/customers', {
    method: 'POST',
    body: JSON.stringify(cus),
  }),
  getCustomerInvoices: () => request<any[]>('/customers/invoices'),
  addCustomerInvoice: (inv: any) => request<any>('/customers/invoices', {
    method: 'POST',
    body: JSON.stringify(inv),
  }),

  // Expenses
  getExpenses: () => request<any[]>('/expenses'),
  addExpense: (exp: any) => request<any>('/expenses', {
    method: 'POST',
    body: JSON.stringify(exp),
  }),

  // Worker payments
  getWorkerPayments: () => request<any[]>('/worker-payments'),
  addWorkerPayment: (pay: any) => request<any>('/worker-payments', {
    method: 'POST',
    body: JSON.stringify(pay),
  }),

  // Notifications
  getNotifications: () => request<any[]>('/notifications'),
  markNotificationRead: (id: string) => request<any>(`/notifications/read/${id}`, {
    method: 'POST',
  }),

  // Dashboard Stats
  getDashboardSummary: () => request<any>('/dashboard/summary'),
};
