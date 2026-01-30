import React, { useState, useEffect } from 'react';
import { Plus, FileText, Download, Eye, AlertCircle } from 'lucide-react';
import DataTable from '../../components/admin/DataTable';
import Modal from '../../components/admin/Modal';
import { paymentsApi, invoicesApi, membersApi, Payment, Member, PaginatedResponse } from '../../services/api';

const paymentMethodColors: Record<string, string> = {
  CASH: 'bg-emerald-500/10 text-emerald-500',
  CARD: 'bg-blue-500/10 text-blue-500',
  BANK_TRANSFER: 'bg-purple-500/10 text-purple-500',
  ONLINE: 'bg-[#F97316]/10 text-[#F97316]',
  CHECK: 'bg-gray-500/10 text-gray-500',
};

const statusColors: Record<string, string> = {
  COMPLETED: 'bg-emerald-500/10 text-emerald-500',
  PENDING: 'bg-amber-500/10 text-amber-500',
  FAILED: 'bg-red-500/10 text-red-500',
  REFUNDED: 'bg-gray-500/10 text-gray-500',
};

const PaymentsPage: React.FC = () => {
  const [payments, setPayments] = useState<PaginatedResponse<Payment> | null>(null);
  const [members, setMembers] = useState<Member[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');

  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    memberId: '',
    amount: 0,
    paymentMethod: 'CASH' as const,
    description: '',
    referenceNo: '',
    createInvoice: true,
  });
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchPayments();
    fetchMembers();
  }, [currentPage, searchTerm]);

  const fetchPayments = async () => {
    try {
      setIsLoading(true);
      const response = await paymentsApi.getAll({
        page: currentPage,
        limit: 10,
        search: searchTerm || undefined,
      });
      setPayments(response);
    } catch (error) {
      console.error('Failed to fetch payments:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchMembers = async () => {
    try {
      const response = await membersApi.getAll({ limit: 100 });
      setMembers(response.data);
    } catch (error) {
      console.error('Failed to fetch members:', error);
    }
  };

  const handleAdd = () => {
    setFormData({
      memberId: '',
      amount: 0,
      paymentMethod: 'CASH',
      description: '',
      referenceNo: '',
      createInvoice: true,
    });
    setFormError('');
    setIsAddModalOpen(true);
  };

  const handleView = (payment: Payment) => {
    setSelectedPayment(payment);
    setIsViewModalOpen(true);
  };

  const handleDownloadInvoice = async (invoiceId: string) => {
    try {
      await invoicesApi.downloadPdf(invoiceId);
    } catch (error) {
      console.error('Failed to download invoice:', error);
    }
  };

  const handleSubmitAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormError('');

    try {
      await paymentsApi.create(formData);
      setIsAddModalOpen(false);
      fetchPayments();
    } catch (error: any) {
      setFormError(error.message || 'Failed to create payment');
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const columns = [
    {
      key: 'member',
      header: 'Member',
      render: (payment: Payment) => (
        <div>
          <p className="font-bold">{`${payment.member.firstName} ${payment.member.lastName}`}</p>
          <p className="text-gray-500 text-xs">{payment.member.memberNumber}</p>
        </div>
      ),
    },
    {
      key: 'amount',
      header: 'Amount',
      render: (payment: Payment) => (
        <span className="font-bold text-[#F97316]">{formatCurrency(payment.amount)}</span>
      ),
    },
    {
      key: 'paymentMethod',
      header: 'Method',
      render: (payment: Payment) => (
        <span
          className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase ${
            paymentMethodColors[payment.paymentMethod]
          }`}
        >
          {payment.paymentMethod.replace('_', ' ')}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (payment: Payment) => (
        <span
          className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase ${
            statusColors[payment.status]
          }`}
        >
          {payment.status}
        </span>
      ),
    },
    {
      key: 'invoice',
      header: 'Invoice',
      render: (payment: Payment) =>
        payment.invoice ? (
          <span className="text-[#F97316] font-bold text-xs">
            {payment.invoice.invoiceNumber}
          </span>
        ) : (
          <span className="text-gray-500 text-xs">-</span>
        ),
    },
    {
      key: 'paymentDate',
      header: 'Date',
      render: (payment: Payment) =>
        new Date(payment.paymentDate).toLocaleDateString(),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black uppercase">Payments</h2>
          <p className="text-gray-500 text-sm">Track and manage all payments</p>
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center gap-2 bg-[#F97316] text-black px-6 py-3 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-[#fb923c] transition-colors"
        >
          <Plus size={18} />
          New Payment
        </button>
      </div>

      {/* Data Table */}
      <DataTable
        columns={columns}
        data={payments?.data || []}
        loading={isLoading}
        pagination={payments?.pagination}
        onPageChange={setCurrentPage}
        onSearch={setSearchTerm}
        searchPlaceholder="Search by member name, number, or reference..."
        actions={(payment) => (
          <>
            <button
              onClick={() => handleView(payment)}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
              title="View Details"
            >
              <Eye size={16} className="text-gray-400" />
            </button>
            {payment.invoice && (
              <button
                onClick={() => handleDownloadInvoice(payment.invoice!.id)}
                className="p-2 rounded-lg bg-white/5 hover:bg-[#F97316]/20 transition-colors"
                title="Download Invoice"
              >
                <Download size={16} className="text-[#F97316]" />
              </button>
            )}
          </>
        )}
      />

      {/* Add Payment Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Record New Payment"
        size="md"
      >
        <form onSubmit={handleSubmitAdd}>
          {formError && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-2">
              <AlertCircle size={18} className="text-red-500" />
              <p className="text-red-500 text-sm">{formError}</p>
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">
                Member *
              </label>
              <select
                value={formData.memberId}
                onChange={(e) => setFormData({ ...formData, memberId: e.target.value })}
                required
                className="w-full bg-[#0D0D0D] border border-white/5 rounded-xl px-4 py-3 text-white focus:border-[#F97316] focus:outline-none"
              >
                <option value="">Select a member</option>
                {members.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.firstName} {member.lastName} ({member.memberNumber})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">
                  Amount ($) *
                </label>
                <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData({ ...formData, amount: parseFloat(e.target.value) || 0 })
                  }
                  required
                  min="0"
                  step="0.01"
                  className="w-full bg-[#0D0D0D] border border-white/5 rounded-xl px-4 py-3 text-white focus:border-[#F97316] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">
                  Payment Method *
                </label>
                <select
                  value={formData.paymentMethod}
                  onChange={(e) =>
                    setFormData({ ...formData, paymentMethod: e.target.value as any })
                  }
                  required
                  className="w-full bg-[#0D0D0D] border border-white/5 rounded-xl px-4 py-3 text-white focus:border-[#F97316] focus:outline-none"
                >
                  <option value="CASH">Cash</option>
                  <option value="CARD">Card</option>
                  <option value="BANK_TRANSFER">Bank Transfer</option>
                  <option value="ONLINE">Online</option>
                  <option value="CHECK">Check</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">
                Description
              </label>
              <input
                type="text"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="e.g., Membership payment - Premium Plan"
                className="w-full bg-[#0D0D0D] border border-white/5 rounded-xl px-4 py-3 text-white focus:border-[#F97316] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">
                Reference Number
              </label>
              <input
                type="text"
                value={formData.referenceNo}
                onChange={(e) => setFormData({ ...formData, referenceNo: e.target.value })}
                placeholder="Transaction or check number"
                className="w-full bg-[#0D0D0D] border border-white/5 rounded-xl px-4 py-3 text-white focus:border-[#F97316] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setFormData({ ...formData, createInvoice: !formData.createInvoice })
                }
                className={`w-12 h-6 rounded-full transition-colors ${
                  formData.createInvoice ? 'bg-[#F97316]' : 'bg-gray-600'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    formData.createInvoice ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
              <span className="text-white font-medium">Generate Invoice</span>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-6 border-t border-white/5">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(false)}
              className="px-6 py-3 rounded-xl border border-white/10 text-gray-400 font-bold text-sm uppercase tracking-wider hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-3 rounded-xl bg-[#F97316] text-black font-bold text-sm uppercase tracking-wider hover:bg-[#fb923c] transition-colors disabled:opacity-50"
            >
              {isSubmitting ? 'Processing...' : 'Record Payment'}
            </button>
          </div>
        </form>
      </Modal>

      {/* View Payment Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        title="Payment Details"
        size="md"
      >
        {selectedPayment && (
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-[#0D0D0D] rounded-xl">
              <div>
                <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">
                  Amount
                </p>
                <p className="text-3xl font-black text-[#F97316]">
                  {formatCurrency(selectedPayment.amount)}
                </p>
              </div>
              <span
                className={`px-4 py-2 rounded-full text-sm font-bold uppercase ${
                  statusColors[selectedPayment.status]
                }`}
              >
                {selectedPayment.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-[#0D0D0D] rounded-xl">
                <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">
                  Member
                </p>
                <p className="text-white font-bold">
                  {selectedPayment.member.firstName} {selectedPayment.member.lastName}
                </p>
                <p className="text-gray-400 text-sm">{selectedPayment.member.memberNumber}</p>
              </div>
              <div className="p-4 bg-[#0D0D0D] rounded-xl">
                <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">
                  Payment Method
                </p>
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase ${
                    paymentMethodColors[selectedPayment.paymentMethod]
                  }`}
                >
                  {selectedPayment.paymentMethod.replace('_', ' ')}
                </span>
              </div>
              <div className="p-4 bg-[#0D0D0D] rounded-xl">
                <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">
                  Date
                </p>
                <p className="text-white font-medium">
                  {new Date(selectedPayment.paymentDate).toLocaleString()}
                </p>
              </div>
              {selectedPayment.referenceNo && (
                <div className="p-4 bg-[#0D0D0D] rounded-xl">
                  <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">
                    Reference
                  </p>
                  <p className="text-white font-medium">{selectedPayment.referenceNo}</p>
                </div>
              )}
            </div>

            {selectedPayment.description && (
              <div className="p-4 bg-[#0D0D0D] rounded-xl">
                <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">
                  Description
                </p>
                <p className="text-white">{selectedPayment.description}</p>
              </div>
            )}

            {selectedPayment.invoice && (
              <div className="p-4 bg-[#F97316]/10 border border-[#F97316]/20 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText size={24} className="text-[#F97316]" />
                  <div>
                    <p className="text-white font-bold">Invoice</p>
                    <p className="text-[#F97316] text-sm">
                      {selectedPayment.invoice.invoiceNumber}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleDownloadInvoice(selectedPayment.invoice!.id)}
                  className="flex items-center gap-2 px-4 py-2 bg-[#F97316] text-black rounded-lg font-bold text-sm uppercase hover:bg-[#fb923c] transition-colors"
                >
                  <Download size={16} />
                  Download
                </button>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default PaymentsPage;
