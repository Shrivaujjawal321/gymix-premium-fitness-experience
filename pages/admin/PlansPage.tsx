import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Check, X, AlertCircle } from 'lucide-react';
import DataTable from '../../components/admin/DataTable';
import Modal from '../../components/admin/Modal';
import { plansApi, MembershipPlan, PaginatedResponse } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';

const PlansPage: React.FC = () => {
  const { isAdmin } = useAuth();
  const [plans, setPlans] = useState<PaginatedResponse<MembershipPlan> | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [showInactive, setShowInactive] = useState(false);

  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<MembershipPlan | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: 0,
    duration: 30,
    features: [''],
    maxMembers: null as number | null,
    isActive: true,
    sortOrder: 0,
  });
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchPlans();
  }, [currentPage, searchTerm, showInactive]);

  const fetchPlans = async () => {
    try {
      setIsLoading(true);
      const response = await plansApi.getAll({
        page: currentPage,
        limit: 10,
        search: searchTerm || undefined,
        includeInactive: showInactive,
      });
      setPlans(response);
    } catch (error) {
      console.error('Failed to fetch plans:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdd = () => {
    setFormData({
      name: '',
      description: '',
      price: 0,
      duration: 30,
      features: [''],
      maxMembers: null,
      isActive: true,
      sortOrder: 0,
    });
    setFormError('');
    setIsAddModalOpen(true);
  };

  const handleEdit = (plan: MembershipPlan) => {
    setSelectedPlan(plan);
    setFormData({
      name: plan.name,
      description: plan.description || '',
      price: plan.price,
      duration: plan.duration,
      features: plan.features.length > 0 ? plan.features : [''],
      maxMembers: plan.maxMembers || null,
      isActive: plan.isActive,
      sortOrder: plan.sortOrder,
    });
    setFormError('');
    setIsEditModalOpen(true);
  };

  const handleDelete = (plan: MembershipPlan) => {
    setSelectedPlan(plan);
    setIsDeleteModalOpen(true);
  };

  const addFeature = () => {
    setFormData({ ...formData, features: [...formData.features, ''] });
  };

  const updateFeature = (index: number, value: string) => {
    const newFeatures = [...formData.features];
    newFeatures[index] = value;
    setFormData({ ...formData, features: newFeatures });
  };

  const removeFeature = (index: number) => {
    const newFeatures = formData.features.filter((_, i) => i !== index);
    setFormData({ ...formData, features: newFeatures.length > 0 ? newFeatures : [''] });
  };

  const handleSubmitAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormError('');

    try {
      const data = {
        ...formData,
        features: formData.features.filter((f) => f.trim() !== ''),
      };
      await plansApi.create(data as any);
      setIsAddModalOpen(false);
      fetchPlans();
    } catch (error: any) {
      setFormError(error.message || 'Failed to create plan');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmitEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan) return;

    setIsSubmitting(true);
    setFormError('');

    try {
      const data = {
        ...formData,
        features: formData.features.filter((f) => f.trim() !== ''),
      };
      await plansApi.update(selectedPlan.id, data as any);
      setIsEditModalOpen(false);
      fetchPlans();
    } catch (error: any) {
      setFormError(error.message || 'Failed to update plan');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!selectedPlan) return;

    setIsSubmitting(true);
    try {
      await plansApi.delete(selectedPlan.id);
      setIsDeleteModalOpen(false);
      fetchPlans();
    } catch (error: any) {
      console.error('Failed to delete plan:', error);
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
      key: 'name',
      header: 'Plan Name',
      render: (plan: MembershipPlan) => (
        <div>
          <p className="font-bold text-[#F97316]">{plan.name}</p>
          <p className="text-gray-500 text-xs truncate max-w-xs">
            {plan.description || 'No description'}
          </p>
        </div>
      ),
    },
    {
      key: 'price',
      header: 'Price',
      render: (plan: MembershipPlan) => (
        <span className="font-bold">{formatCurrency(plan.price)}</span>
      ),
    },
    {
      key: 'duration',
      header: 'Duration',
      render: (plan: MembershipPlan) => `${plan.duration} days`,
    },
    {
      key: 'activeMembers',
      header: 'Members',
      render: (plan: MembershipPlan) => (
        <span className="px-2.5 py-1 rounded-full bg-[#F97316]/10 text-[#F97316] text-xs font-bold">
          {plan.activeMembers} active
        </span>
      ),
    },
    {
      key: 'isActive',
      header: 'Status',
      render: (plan: MembershipPlan) => (
        <span
          className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase ${
            plan.isActive
              ? 'bg-emerald-500/10 text-emerald-500'
              : 'bg-gray-500/10 text-gray-500'
          }`}
        >
          {plan.isActive ? 'Active' : 'Inactive'}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black uppercase">Membership Plans</h2>
          <p className="text-gray-500 text-sm">Manage membership plans and pricing</p>
        </div>
        {isAdmin && (
          <button
            onClick={handleAdd}
            className="flex items-center gap-2 bg-[#F97316] text-black px-6 py-3 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-[#fb923c] transition-colors"
          >
            <Plus size={18} />
            Add Plan
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex gap-3">
        <button
          onClick={() => setShowInactive(!showInactive)}
          className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${
            showInactive
              ? 'bg-[#F97316] text-black'
              : 'bg-[#1A1A1A] text-gray-400 hover:text-white border border-white/5'
          }`}
        >
          Show Inactive
        </button>
      </div>

      {/* Data Table */}
      <DataTable
        columns={columns}
        data={plans?.data || []}
        loading={isLoading}
        pagination={plans?.pagination}
        onPageChange={setCurrentPage}
        onSearch={setSearchTerm}
        searchPlaceholder="Search plans by name..."
        actions={(plan) =>
          isAdmin ? (
            <>
              <button
                onClick={() => handleEdit(plan)}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                title="Edit"
              >
                <Edit2 size={16} className="text-gray-400" />
              </button>
              <button
                onClick={() => handleDelete(plan)}
                className="p-2 rounded-lg bg-white/5 hover:bg-red-500/20 transition-colors"
                title="Delete"
              >
                <Trash2 size={16} className="text-red-500" />
              </button>
            </>
          ) : null
        }
      />

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isAddModalOpen || isEditModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setIsEditModalOpen(false);
        }}
        title={isAddModalOpen ? 'Add New Plan' : 'Edit Plan'}
        size="lg"
      >
        <form onSubmit={isAddModalOpen ? handleSubmitAdd : handleSubmitEdit}>
          {formError && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-2">
              <AlertCircle size={18} className="text-red-500" />
              <p className="text-red-500 text-sm">{formError}</p>
            </div>
          )}

          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">
                  Plan Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full bg-[#0D0D0D] border border-white/5 rounded-xl px-4 py-3 text-white focus:border-[#F97316] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">
                  Sort Order
                </label>
                <input
                  type="number"
                  value={formData.sortOrder}
                  onChange={(e) =>
                    setFormData({ ...formData, sortOrder: parseInt(e.target.value) || 0 })
                  }
                  className="w-full bg-[#0D0D0D] border border-white/5 rounded-xl px-4 py-3 text-white focus:border-[#F97316] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={2}
                className="w-full bg-[#0D0D0D] border border-white/5 rounded-xl px-4 py-3 text-white focus:border-[#F97316] focus:outline-none resize-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">
                  Price ($) *
                </label>
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })
                  }
                  required
                  min="0"
                  step="0.01"
                  className="w-full bg-[#0D0D0D] border border-white/5 rounded-xl px-4 py-3 text-white focus:border-[#F97316] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">
                  Duration (days) *
                </label>
                <input
                  type="number"
                  value={formData.duration}
                  onChange={(e) =>
                    setFormData({ ...formData, duration: parseInt(e.target.value) || 30 })
                  }
                  required
                  min="1"
                  className="w-full bg-[#0D0D0D] border border-white/5 rounded-xl px-4 py-3 text-white focus:border-[#F97316] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">
                  Max Members
                </label>
                <input
                  type="number"
                  value={formData.maxMembers || ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      maxMembers: e.target.value ? parseInt(e.target.value) : null,
                    })
                  }
                  min="1"
                  placeholder="Unlimited"
                  className="w-full bg-[#0D0D0D] border border-white/5 rounded-xl px-4 py-3 text-white focus:border-[#F97316] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-gray-400 text-xs font-bold uppercase tracking-widest">
                  Features
                </label>
                <button
                  type="button"
                  onClick={addFeature}
                  className="text-[#F97316] text-xs font-bold uppercase tracking-widest flex items-center gap-1"
                >
                  <Plus size={14} /> Add Feature
                </button>
              </div>
              <div className="space-y-2">
                {formData.features.map((feature, index) => (
                  <div key={index} className="flex gap-2">
                    <input
                      type="text"
                      value={feature}
                      onChange={(e) => updateFeature(index, e.target.value)}
                      placeholder={`Feature ${index + 1}`}
                      className="flex-1 bg-[#0D0D0D] border border-white/5 rounded-xl px-4 py-3 text-white focus:border-[#F97316] focus:outline-none"
                    />
                    {formData.features.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeFeature(index)}
                        className="p-3 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500/20 transition-colors"
                      >
                        <X size={18} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, isActive: !formData.isActive })}
                className={`w-12 h-6 rounded-full transition-colors ${
                  formData.isActive ? 'bg-[#F97316]' : 'bg-gray-600'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    formData.isActive ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
              <span className="text-white font-medium">
                {formData.isActive ? 'Active' : 'Inactive'}
              </span>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-6 border-t border-white/5">
            <button
              type="button"
              onClick={() => {
                setIsAddModalOpen(false);
                setIsEditModalOpen(false);
              }}
              className="px-6 py-3 rounded-xl border border-white/10 text-gray-400 font-bold text-sm uppercase tracking-wider hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-3 rounded-xl bg-[#F97316] text-black font-bold text-sm uppercase tracking-wider hover:bg-[#fb923c] transition-colors disabled:opacity-50"
            >
              {isSubmitting ? 'Saving...' : isAddModalOpen ? 'Create Plan' : 'Save Changes'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Delete Plan"
        size="sm"
      >
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-4">
            <Trash2 size={32} className="text-red-500" />
          </div>
          <p className="text-white mb-2">Are you sure you want to delete</p>
          <p className="text-[#F97316] font-bold text-lg mb-4">{selectedPlan?.name}?</p>
          {selectedPlan && selectedPlan.activeMembers > 0 && (
            <p className="text-amber-500 text-sm mb-4">
              This plan has {selectedPlan.activeMembers} active members. It will be deactivated
              instead of deleted.
            </p>
          )}
          <div className="flex gap-3">
            <button
              onClick={() => setIsDeleteModalOpen(false)}
              className="flex-1 px-6 py-3 rounded-xl border border-white/10 text-gray-400 font-bold text-sm uppercase tracking-wider hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmDelete}
              disabled={isSubmitting}
              className="flex-1 px-6 py-3 rounded-xl bg-red-500 text-white font-bold text-sm uppercase tracking-wider hover:bg-red-600 transition-colors disabled:opacity-50"
            >
              {isSubmitting ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default PlansPage;
