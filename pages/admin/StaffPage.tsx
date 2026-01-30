import React, { useState, useEffect } from 'react';
import {
  Plus,
  Edit2,
  Trash2,
  Mail,
  Phone,
  X,
  User,
  DollarSign,
  Briefcase,
} from 'lucide-react';
import Modal from '../../components/admin/Modal';
import { staffApi, Staff } from '../../services/api';

const statusColors = {
  ACTIVE: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  INACTIVE: 'bg-gray-500/10 text-gray-500 border-gray-500/20',
};

const StaffPage: React.FC = () => {
  const [staff, setStaff] = useState<Staff[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    role: '',
    salary: '',
  });

  useEffect(() => {
    fetchStaff();
  }, []);

  const fetchStaff = async () => {
    try {
      setIsLoading(true);
      const response = await staffApi.getAll({ includeInactive: true });
      setStaff(response.data || []);
    } catch (error) {
      console.error('Failed to fetch staff:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      role: '',
      salary: '',
    });
    setFormError('');
  };

  const handleAdd = () => {
    resetForm();
    setIsAddModalOpen(true);
  };

  const handleEdit = (staffMember: Staff) => {
    setSelectedStaff(staffMember);
    setFormData({
      firstName: staffMember.firstName,
      lastName: staffMember.lastName,
      email: staffMember.email,
      phone: staffMember.phone || '',
      role: staffMember.role || '',
      salary: staffMember.salary ? String(staffMember.salary) : '',
    });
    setIsEditModalOpen(true);
  };

  const handleDelete = (staffMember: Staff) => {
    setSelectedStaff(staffMember);
    setIsDeleteModalOpen(true);
  };

  const handleSubmitAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setIsSubmitting(true);

    try {
      await staffApi.create({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        role: formData.role,
        salary: formData.salary ? parseFloat(formData.salary) : undefined,
      });
      setIsAddModalOpen(false);
      fetchStaff();
    } catch (error: any) {
      setFormError(error.message || 'Failed to add staff');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmitEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStaff) return;

    setFormError('');
    setIsSubmitting(true);

    try {
      await staffApi.update(selectedStaff.id, {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        role: formData.role,
        salary: formData.salary ? parseFloat(formData.salary) : undefined,
      });
      setIsEditModalOpen(false);
      fetchStaff();
    } catch (error: any) {
      setFormError(error.message || 'Failed to update staff');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!selectedStaff) return;

    setIsSubmitting(true);
    try {
      await staffApi.delete(selectedStaff.id);
      setIsDeleteModalOpen(false);
      fetchStaff();
    } catch (error: any) {
      console.error('Failed to delete staff:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatCurrency = (amount: number | undefined) => {
    if (!amount) return '-';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <p className="text-orange-500 text-sm font-bold uppercase tracking-wider">Management</p>
          <h1 className="text-2xl md:text-3xl font-black uppercase">Staff Members</h1>
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold uppercase tracking-wider text-sm px-6 py-3 rounded-lg transition-all"
        >
          <Plus size={18} />
          Add Staff
        </button>
      </div>

      {/* Staff Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {staff.map((staffMember) => (
          <div
            key={staffMember.id}
            className={`bg-zinc-900 rounded-xl border p-6 transition-all hover:-translate-y-1 ${
              staffMember.status === 'ACTIVE'
                ? 'border-zinc-800 hover:border-orange-500/30'
                : 'border-zinc-800/50 opacity-60'
            }`}
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-orange-500/20 flex items-center justify-center">
                  <span className="text-xl font-bold text-orange-500">
                    {staffMember.firstName.charAt(0)}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {staffMember.firstName} {staffMember.lastName}
                  </h3>
                  <p className="text-orange-500 text-sm flex items-center gap-1">
                    <Briefcase size={14} />
                    {staffMember.role || 'Staff'}
                  </p>
                </div>
              </div>
              <span
                className={`px-2 py-1 rounded-full text-xs font-bold border ${
                  statusColors[staffMember.status as keyof typeof statusColors] || statusColors.INACTIVE
                }`}
              >
                {staffMember.status}
              </span>
            </div>

            {/* Contact Info */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-3 text-gray-400">
                <Mail size={16} />
                <span className="text-sm truncate">{staffMember.email}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Phone size={16} />
                <span className="text-sm">{staffMember.phone || '-'}</span>
              </div>
            </div>

            {/* Details */}
            <div className="grid grid-cols-2 gap-4 mb-4 pt-4 border-t border-zinc-800">
              <div>
                <p className="text-gray-500 text-xs uppercase tracking-wider">Staff ID</p>
                <p className="text-white font-bold">{staffMember.employeeId}</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs uppercase tracking-wider">Salary</p>
                <p className="text-white font-bold flex items-center gap-1">
                  <DollarSign size={14} className="text-orange-500" />
                  {formatCurrency(staffMember.salary)}
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleEdit(staffMember)}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-zinc-700 text-gray-400 hover:border-orange-500 hover:text-orange-500 transition-all text-sm"
              >
                <Edit2 size={16} />
                Edit
              </button>
              <button
                onClick={() => handleDelete(staffMember)}
                className="p-3 rounded-lg border border-zinc-700 text-gray-400 hover:border-red-500 hover:text-red-400 transition-all"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}

        {staff.length === 0 && (
          <div className="col-span-full text-center py-16">
            <User size={48} className="mx-auto text-gray-600 mb-4" />
            <p className="text-gray-500">No staff members found</p>
            <button
              onClick={handleAdd}
              className="mt-4 text-orange-500 hover:text-orange-400"
            >
              Add your first staff member
            </button>
          </div>
        )}
      </div>

      {/* Add Modal */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add New Staff">
        <form onSubmit={handleSubmitAdd} className="space-y-4">
          {formError && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-red-500 text-sm">
              {formError}
            </div>
          )}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-400 text-sm mb-2">First Name *</label>
              <input
                type="text"
                required
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-white focus:border-orange-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-2">Last Name *</label>
              <input
                type="text"
                required
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-white focus:border-orange-500 outline-none"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-400 text-sm mb-2">Email *</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-white focus:border-orange-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-2">Phone</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-white focus:border-orange-500 outline-none"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-400 text-sm mb-2">Role *</label>
              <input
                type="text"
                required
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                placeholder="e.g., Front Desk, Manager"
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-white focus:border-orange-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-2">Salary ($)</label>
              <input
                type="number"
                min="0"
                value={formData.salary}
                onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-white focus:border-orange-500 outline-none"
              />
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(false)}
              className="px-6 py-3 rounded-lg border border-zinc-700 text-gray-400 hover:text-white transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-3 rounded-lg bg-orange-500 text-white font-bold hover:bg-orange-600 transition-all disabled:opacity-50"
            >
              {isSubmitting ? 'Adding...' : 'Add Staff'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Edit Modal */}
      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Staff">
        <form onSubmit={handleSubmitEdit} className="space-y-4">
          {formError && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-red-500 text-sm">
              {formError}
            </div>
          )}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-400 text-sm mb-2">First Name *</label>
              <input
                type="text"
                required
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-white focus:border-orange-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-2">Last Name *</label>
              <input
                type="text"
                required
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-white focus:border-orange-500 outline-none"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-400 text-sm mb-2">Email *</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-white focus:border-orange-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-2">Phone</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-white focus:border-orange-500 outline-none"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-400 text-sm mb-2">Role *</label>
              <input
                type="text"
                required
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-white focus:border-orange-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-2">Salary ($)</label>
              <input
                type="number"
                min="0"
                value={formData.salary}
                onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-white focus:border-orange-500 outline-none"
              />
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={() => setIsEditModalOpen(false)}
              className="px-6 py-3 rounded-lg border border-zinc-700 text-gray-400 hover:text-white transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-3 rounded-lg bg-orange-500 text-white font-bold hover:bg-orange-600 transition-all disabled:opacity-50"
            >
              {isSubmitting ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} title="Delete Staff">
        <div className="space-y-4">
          <p className="text-gray-400">
            Are you sure you want to delete{' '}
            <span className="text-white font-bold">
              {selectedStaff?.firstName} {selectedStaff?.lastName}
            </span>
            ? This action cannot be undone.
          </p>
          <div className="flex justify-end gap-3">
            <button
              onClick={() => setIsDeleteModalOpen(false)}
              className="px-6 py-3 rounded-lg border border-zinc-700 text-gray-400 hover:text-white transition-all"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmDelete}
              disabled={isSubmitting}
              className="px-6 py-3 rounded-lg bg-red-500 text-white font-bold hover:bg-red-600 transition-all disabled:opacity-50"
            >
              {isSubmitting ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default StaffPage;
