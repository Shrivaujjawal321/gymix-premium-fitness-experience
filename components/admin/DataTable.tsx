import React from 'react';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Search, Filter } from 'lucide-react';

interface Column<T> {
  key: keyof T | string;
  header: string;
  render?: (item: T) => React.ReactNode;
  sortable?: boolean;
  width?: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  loading?: boolean;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  onPageChange?: (page: number) => void;
  onSearch?: (search: string) => void;
  searchPlaceholder?: string;
  onRowClick?: (item: T) => void;
  actions?: (item: T) => React.ReactNode;
  emptyMessage?: string;
}

function DataTable<T extends { id?: string }>({
  columns,
  data,
  loading = false,
  pagination,
  onPageChange,
  onSearch,
  searchPlaceholder = 'Search...',
  onRowClick,
  actions,
  emptyMessage = 'No data found',
}: DataTableProps<T>) {
  const [searchTerm, setSearchTerm] = React.useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(searchTerm);
  };

  const getValue = (item: T, key: string): any => {
    const keys = key.split('.');
    let value: any = item;
    for (const k of keys) {
      value = value?.[k];
    }
    return value;
  };

  return (
    <div className="bg-[#1A1A1A] rounded-2xl border border-white/5 overflow-hidden">
      {/* Search and Filters */}
      {onSearch && (
        <div className="p-4 border-b border-white/5">
          <form onSubmit={handleSearch} className="flex gap-3">
            <div className="flex-1 flex items-center gap-2 bg-[#0D0D0D] rounded-xl px-4 py-2.5 border border-white/5 focus-within:border-[#F97316]/30">
              <Search size={18} className="text-gray-500" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={searchPlaceholder}
                className="bg-transparent text-white text-sm focus:outline-none w-full placeholder-gray-500"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#F97316] text-black rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-[#fb923c] transition-colors"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/5">
              {columns.map((column, index) => (
                <th
                  key={index}
                  className={`px-6 py-4 text-left text-[10px] font-black uppercase tracking-widest text-gray-500 ${
                    column.width || ''
                  }`}
                >
                  {column.header}
                </th>
              ))}
              {actions && (
                <th className="px-6 py-4 text-right text-[10px] font-black uppercase tracking-widest text-gray-500">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td
                  colSpan={columns.length + (actions ? 1 : 0)}
                  className="px-6 py-12 text-center"
                >
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-10 h-10 border-4 border-[#F97316]/20 border-t-[#F97316] rounded-full animate-spin" />
                    <p className="text-gray-500 text-sm font-bold uppercase tracking-widest">
                      Loading...
                    </p>
                  </div>
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (actions ? 1 : 0)}
                  className="px-6 py-12 text-center"
                >
                  <p className="text-gray-500 text-sm font-bold">{emptyMessage}</p>
                </td>
              </tr>
            ) : (
              data.map((item, rowIndex) => (
                <tr
                  key={item.id || rowIndex}
                  onClick={() => onRowClick?.(item)}
                  className={`border-b border-white/5 transition-colors ${
                    onRowClick
                      ? 'cursor-pointer hover:bg-white/5'
                      : ''
                  }`}
                >
                  {columns.map((column, colIndex) => (
                    <td
                      key={colIndex}
                      className="px-6 py-4 text-sm text-white"
                    >
                      {column.render
                        ? column.render(item)
                        : getValue(item, column.key as string) ?? '-'}
                    </td>
                  ))}
                  {actions && (
                    <td className="px-6 py-4 text-right">
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="flex justify-end gap-2"
                      >
                        {actions(item)}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="p-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            Showing{' '}
            <span className="text-white font-bold">
              {(pagination.page - 1) * pagination.limit + 1}
            </span>{' '}
            to{' '}
            <span className="text-white font-bold">
              {Math.min(pagination.page * pagination.limit, pagination.total)}
            </span>{' '}
            of <span className="text-white font-bold">{pagination.total}</span>{' '}
            results
          </p>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onPageChange?.(1)}
              disabled={pagination.page === 1}
              className="p-2 rounded-lg bg-[#0D0D0D] border border-white/5 text-gray-400 hover:text-white hover:border-[#F97316]/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <ChevronsLeft size={18} />
            </button>
            <button
              onClick={() => onPageChange?.(pagination.page - 1)}
              disabled={pagination.page === 1}
              className="p-2 rounded-lg bg-[#0D0D0D] border border-white/5 text-gray-400 hover:text-white hover:border-[#F97316]/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
                let page: number;
                if (pagination.totalPages <= 5) {
                  page = i + 1;
                } else if (pagination.page <= 3) {
                  page = i + 1;
                } else if (pagination.page >= pagination.totalPages - 2) {
                  page = pagination.totalPages - 4 + i;
                } else {
                  page = pagination.page - 2 + i;
                }

                return (
                  <button
                    key={page}
                    onClick={() => onPageChange?.(page)}
                    className={`w-10 h-10 rounded-lg font-bold text-sm transition-all ${
                      pagination.page === page
                        ? 'bg-[#F97316] text-black'
                        : 'bg-[#0D0D0D] border border-white/5 text-gray-400 hover:text-white hover:border-[#F97316]/30'
                    }`}
                  >
                    {page}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => onPageChange?.(pagination.page + 1)}
              disabled={pagination.page === pagination.totalPages}
              className="p-2 rounded-lg bg-[#0D0D0D] border border-white/5 text-gray-400 hover:text-white hover:border-[#F97316]/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <ChevronRight size={18} />
            </button>
            <button
              onClick={() => onPageChange?.(pagination.totalPages)}
              disabled={pagination.page === pagination.totalPages}
              className="p-2 rounded-lg bg-[#0D0D0D] border border-white/5 text-gray-400 hover:text-white hover:border-[#F97316]/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <ChevronsRight size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default DataTable;
