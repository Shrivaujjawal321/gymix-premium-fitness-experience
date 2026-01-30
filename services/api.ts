const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

interface ApiOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: any;
  headers?: Record<string, string>;
}

class ApiError extends Error {
  status: number;
  data: any;

  constructor(message: string, status: number, data?: any) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

const getAuthToken = (): string | null => {
  return localStorage.getItem('gymix_token');
};

const setAuthToken = (token: string): void => {
  localStorage.setItem('gymix_token', token);
};

const removeAuthToken = (): void => {
  localStorage.removeItem('gymix_token');
};

const apiRequest = async <T>(endpoint: string, options: ApiOptions = {}): Promise<T> => {
  const { method = 'GET', body, headers = {} } = options;

  const token = getAuthToken();

  const requestHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    ...headers,
  };

  if (token) {
    requestHeaders['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method,
    headers: requestHeaders,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    if (response.status === 401) {
      removeAuthToken();
      window.location.hash = '#ADMIN_LOGIN';
    }
    throw new ApiError(
      data?.error || 'An error occurred',
      response.status,
      data
    );
  }

  return data;
};

// Auth API
export const authApi = {
  login: async (email: string, password: string) => {
    const response = await apiRequest<{
      token: string;
      user: { id: string; email: string; name: string; role: string };
    }>('/auth/login', {
      method: 'POST',
      body: { email, password },
    });
    setAuthToken(response.token);
    return response;
  },

  logout: async () => {
    try {
      await apiRequest('/auth/logout', { method: 'POST' });
    } finally {
      removeAuthToken();
    }
  },

  getMe: async () => {
    return apiRequest<{ user: { id: string; email: string; name: string; role: string } }>('/auth/me');
  },

  changePassword: async (currentPassword: string, newPassword: string) => {
    return apiRequest('/auth/change-password', {
      method: 'POST',
      body: { currentPassword, newPassword },
    });
  },
};

// Dashboard API
export const dashboardApi = {
  getSummary: async () => {
    return apiRequest<{
      members: {
        total: number;
        active: number;
        inactive: number;
        expired: number;
        newToday: number;
        newThisMonth: number;
      };
      revenue: {
        today: number;
        thisMonth: number;
        total: number;
      };
      expiringMemberships: Array<{
        id: string;
        memberId: string;
        memberName: string;
        memberNumber: string;
        email: string;
        planName: string;
        endDate: string;
        daysRemaining: number;
      }>;
      recentPayments: Array<{
        id: string;
        memberName: string;
        memberNumber: string;
        amount: number;
        paymentMethod: string;
        paymentDate: string;
      }>;
      staff: { total: number; active: number };
      trainers: { total: number; active: number };
      planStats: Array<{
        id: string;
        name: string;
        price: number;
        activeMembers: number;
      }>;
    }>('/admin/dashboard/summary');
  },
};

// Members API
export interface Member {
  id: string;
  memberNumber: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  dateOfBirth?: string;
  gender?: 'MALE' | 'FEMALE' | 'OTHER';
  address?: string;
  emergencyContact?: string;
  emergencyPhone?: string;
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED' | 'EXPIRED';
  joinDate: string;
  currentPlan?: string;
  membershipEndDate?: string;
  createdAt: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export const membersApi = {
  getAll: async (params?: {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
  }) => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) searchParams.set(key, String(value));
      });
    }
    return apiRequest<PaginatedResponse<Member>>(`/members?${searchParams}`);
  },

  getById: async (id: string) => {
    return apiRequest<{ data: Member & { memberships: any[]; payments: any[] } }>(`/members/${id}`);
  },

  create: async (data: Omit<Member, 'id' | 'memberNumber' | 'status' | 'joinDate' | 'createdAt'>) => {
    return apiRequest<{ message: string; data: Member }>('/members', {
      method: 'POST',
      body: data,
    });
  },

  update: async (id: string, data: Partial<Member>) => {
    return apiRequest<{ message: string; data: Member }>(`/members/${id}`, {
      method: 'PUT',
      body: data,
    });
  },

  delete: async (id: string) => {
    return apiRequest<{ message: string }>(`/members/${id}`, {
      method: 'DELETE',
    });
  },

  getMembershipHistory: async (id: string) => {
    return apiRequest<{ data: any[] }>(`/members/${id}/membership-history`);
  },

  addMembership: async (id: string, data: { planId: string; startDate: string; notes?: string }) => {
    return apiRequest<{ message: string; data: any }>(`/members/${id}/membership`, {
      method: 'POST',
      body: data,
    });
  },
};

// Plans API
export interface MembershipPlan {
  id: string;
  name: string;
  description?: string;
  price: number;
  duration: number;
  features: string[];
  maxMembers?: number;
  isActive: boolean;
  activeMembers: number;
  sortOrder: number;
}

export const plansApi = {
  getAll: async (params?: { page?: number; limit?: number; search?: string; includeInactive?: boolean }) => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) searchParams.set(key, String(value));
      });
    }
    return apiRequest<PaginatedResponse<MembershipPlan>>(`/plans?${searchParams}`);
  },

  getById: async (id: string) => {
    return apiRequest<{ data: MembershipPlan }>(`/plans/${id}`);
  },

  create: async (data: Omit<MembershipPlan, 'id' | 'activeMembers'>) => {
    return apiRequest<{ message: string; data: MembershipPlan }>('/plans', {
      method: 'POST',
      body: data,
    });
  },

  update: async (id: string, data: Partial<MembershipPlan>) => {
    return apiRequest<{ message: string; data: MembershipPlan }>(`/plans/${id}`, {
      method: 'PUT',
      body: data,
    });
  },

  delete: async (id: string) => {
    return apiRequest<{ message: string }>(`/plans/${id}`, {
      method: 'DELETE',
    });
  },
};

// Payments API
export interface Payment {
  id: string;
  memberId: string;
  amount: number;
  paymentMethod: 'CASH' | 'CARD' | 'BANK_TRANSFER' | 'ONLINE' | 'CHECK';
  paymentDate: string;
  description?: string;
  referenceNo?: string;
  status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'REFUNDED';
  member: {
    id: string;
    firstName: string;
    lastName: string;
    memberNumber: string;
    email: string;
  };
  invoice?: {
    id: string;
    invoiceNumber: string;
    status: string;
  };
}

export const paymentsApi = {
  getAll: async (params?: { page?: number; limit?: number; search?: string; memberId?: string }) => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) searchParams.set(key, String(value));
      });
    }
    return apiRequest<PaginatedResponse<Payment>>(`/payments?${searchParams}`);
  },

  getById: async (id: string) => {
    return apiRequest<{ data: Payment }>(`/payments/${id}`);
  },

  create: async (data: {
    memberId: string;
    amount: number;
    paymentMethod: string;
    description?: string;
    referenceNo?: string;
    createInvoice?: boolean;
  }) => {
    return apiRequest<{ message: string; data: Payment }>('/payments', {
      method: 'POST',
      body: data,
    });
  },
};

// Invoices API
export interface Invoice {
  id: string;
  invoiceNumber: string;
  totalAmount: number;
  tax?: number;
  discount?: number;
  status: 'DRAFT' | 'ISSUED' | 'PAID' | 'OVERDUE' | 'CANCELLED';
  issuedDate: string;
  payment: Payment;
}

export const invoicesApi = {
  getAll: async (params?: { page?: number; limit?: number; search?: string }) => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) searchParams.set(key, String(value));
      });
    }
    return apiRequest<PaginatedResponse<Invoice>>(`/invoices?${searchParams}`);
  },

  getById: async (id: string) => {
    return apiRequest<{ data: Invoice }>(`/invoices/${id}`);
  },

  downloadPdf: async (id: string) => {
    const token = getAuthToken();
    const response = await fetch(`${API_BASE_URL}/invoices/${id}/pdf`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new ApiError('Failed to download invoice', response.status);
    }

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `invoice-${id}.pdf`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  },
};

// Staff API
export interface Staff {
  id: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  position: string;
  department?: string;
  hireDate: string;
  salary?: number;
  status: 'ACTIVE' | 'ON_LEAVE' | 'TERMINATED';
  profileImage?: string;
}

export const staffApi = {
  getAll: async (params?: { page?: number; limit?: number; search?: string; status?: string }) => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) searchParams.set(key, String(value));
      });
    }
    return apiRequest<PaginatedResponse<Staff>>(`/staff?${searchParams}`);
  },

  getById: async (id: string) => {
    return apiRequest<{ data: Staff }>(`/staff/${id}`);
  },

  create: async (data: Omit<Staff, 'id' | 'employeeId' | 'status'>) => {
    return apiRequest<{ message: string; data: Staff }>('/staff', {
      method: 'POST',
      body: data,
    });
  },

  update: async (id: string, data: Partial<Staff>) => {
    return apiRequest<{ message: string; data: Staff }>(`/staff/${id}`, {
      method: 'PUT',
      body: data,
    });
  },

  delete: async (id: string) => {
    return apiRequest<{ message: string }>(`/staff/${id}`, {
      method: 'DELETE',
    });
  },
};

// Trainers API
export interface Trainer {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  specializations: string[];
  certifications: string[];
  bio?: string;
  profileImage?: string;
  hourlyRate?: number;
  status: 'ACTIVE' | 'INACTIVE' | 'ON_LEAVE';
  hireDate?: string;
}

export const trainersApi = {
  getAll: async (params?: { page?: number; limit?: number; search?: string; status?: string }) => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) searchParams.set(key, String(value));
      });
    }
    return apiRequest<PaginatedResponse<Trainer>>(`/trainers?${searchParams}`);
  },

  getById: async (id: string) => {
    return apiRequest<{ data: Trainer }>(`/trainers/${id}`);
  },

  create: async (data: Omit<Trainer, 'id' | 'status'>) => {
    return apiRequest<{ message: string; data: Trainer }>('/trainers', {
      method: 'POST',
      body: data,
    });
  },

  update: async (id: string, data: Partial<Trainer>) => {
    return apiRequest<{ message: string; data: Trainer }>(`/trainers/${id}`, {
      method: 'PUT',
      body: data,
    });
  },

  delete: async (id: string) => {
    return apiRequest<{ message: string }>(`/trainers/${id}`, {
      method: 'DELETE',
    });
  },
};

// Notifications API
export const notificationsApi = {
  getExpiringMembers: async (days: number = 7) => {
    return apiRequest<{
      data: Array<{
        membershipId: string;
        memberId: string;
        memberName: string;
        memberNumber: string;
        email: string;
        phone?: string;
        planName: string;
        planPrice: number;
        endDate: string;
        daysRemaining: number;
      }>;
      count: number;
      threshold: number;
    }>(`/notifications/expiring-members?days=${days}`);
  },

  getExpiredMembers: async () => {
    return apiRequest<{
      data: Array<{
        membershipId: string;
        memberId: string;
        memberName: string;
        memberNumber: string;
        memberStatus: string;
        email: string;
        phone?: string;
        planName: string;
        endDate: string;
        daysSinceExpiry: number;
      }>;
      count: number;
    }>('/notifications/expired-members');
  },

  getRecentSignups: async (limit: number = 10) => {
    return apiRequest<{
      data: Array<{
        id: string;
        memberName: string;
        memberNumber: string;
        email: string;
        joinDate: string;
        currentPlan?: string;
      }>;
      count: number;
    }>(`/notifications/recent-signups?limit=${limit}`);
  },
};

export { ApiError, getAuthToken, setAuthToken, removeAuthToken };
