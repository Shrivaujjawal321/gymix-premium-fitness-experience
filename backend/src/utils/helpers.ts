/**
 * Generate a unique member number
 * Format: GYM-YYYYMM-XXXXX (e.g., GYM-202401-00001)
 */
export const generateMemberNumber = (lastNumber: number = 0): string => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const sequence = String(lastNumber + 1).padStart(5, '0');
  return `GYM-${year}${month}-${sequence}`;
};

/**
 * Generate a unique employee ID
 * Format: EMP-XXXXX (e.g., EMP-00001)
 */
export const generateEmployeeId = (lastNumber: number = 0): string => {
  const sequence = String(lastNumber + 1).padStart(5, '0');
  return `EMP-${sequence}`;
};

/**
 * Generate a unique invoice number
 * Format: INV-YYYYMMDD-XXXXX (e.g., INV-20240115-00001)
 */
export const generateInvoiceNumber = (lastNumber: number = 0): string => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const sequence = String(lastNumber + 1).padStart(5, '0');
  return `INV-${year}${month}${day}-${sequence}`;
};

/**
 * Calculate membership end date based on duration (in days)
 */
export const calculateEndDate = (startDate: Date, durationDays: number): Date => {
  const endDate = new Date(startDate);
  endDate.setDate(endDate.getDate() + durationDays);
  return endDate;
};

/**
 * Check if a membership is expiring soon (within specified days)
 */
export const isExpiringSoon = (endDate: Date, daysThreshold: number = 7): boolean => {
  const now = new Date();
  const diffTime = endDate.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays > 0 && diffDays <= daysThreshold;
};

/**
 * Check if a membership is expired
 */
export const isExpired = (endDate: Date): boolean => {
  return new Date() > endDate;
};

/**
 * Format currency
 */
export const formatCurrency = (amount: number, currency: string = 'USD'): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount);
};

/**
 * Format date to ISO string (date only)
 */
export const formatDateISO = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

/**
 * Parse date string to Date object
 */
export const parseDate = (dateString: string): Date => {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    throw new Error(`Invalid date: ${dateString}`);
  }
  return date;
};

/**
 * Get date range for today
 */
export const getTodayRange = (): { start: Date; end: Date } => {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const end = new Date();
  end.setHours(23, 59, 59, 999);
  return { start, end };
};

/**
 * Get date range for current month
 */
export const getCurrentMonthRange = (): { start: Date; end: Date } => {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  const end = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);
  return { start, end };
};

/**
 * Pagination helper
 */
export const paginate = <T>(
  items: T[],
  page: number,
  limit: number
): { data: T[]; total: number; page: number; limit: number; totalPages: number } => {
  const total = items.length;
  const totalPages = Math.ceil(total / limit);
  const startIndex = (page - 1) * limit;
  const data = items.slice(startIndex, startIndex + limit);

  return {
    data,
    total,
    page,
    limit,
    totalPages,
  };
};

/**
 * Build Prisma orderBy object from query params
 */
export const buildOrderBy = (
  sortBy?: string,
  sortOrder: 'asc' | 'desc' = 'desc'
): Record<string, 'asc' | 'desc'> | undefined => {
  if (!sortBy) return undefined;
  return { [sortBy]: sortOrder };
};

/**
 * Build Prisma search filter for multiple fields
 */
export const buildSearchFilter = (
  search: string | undefined,
  fields: string[]
): object | undefined => {
  if (!search) return undefined;
  return {
    OR: fields.map((field) => ({
      [field]: {
        contains: search,
        mode: 'insensitive',
      },
    })),
  };
};
