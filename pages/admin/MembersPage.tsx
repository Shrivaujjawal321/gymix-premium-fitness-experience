import React, { useState, useEffect } from 'react';
import {
  Plus,
  Eye,
  Edit2,
  Trash2,
  Mail,
  Phone,
  Calendar,
  CreditCard,
  X,
  Check,
  AlertCircle,
} from 'lucide-react';
import DataTable from '../../components/admin/DataTable';
import Modal from '../../components/admin/Modal';
import { membersApi, plansApi, Member, MembershipPlan, PaginatedResponse } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';

const statusColors = {
  ACTIVE: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  INACTIVE: 'bg-gray-500/10 text-gray-500 border-gray-500/20',
  SUSPENDED: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
  EXPIRED: 'bg-red-500/10 text-red-500 border-red-500/20',
};

const MembersPage: React.FC = () => {
  const { isAdmin } = useAuth();
  const [members, setMembers] = useState<PaginatedResponse<Member> | null>(null);
  const [plans, setPlans] = useState<MembershipPlan[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('');

  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isMembershipModalOpen, setIsMembershipModalOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [memberDetails, setMemberDetails] = useState<any>(null);

  // Form states
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    address: '',
    emergencyContact: '',
    emergencyPhone: '',
    notes: '',
  });
  const [membershipData, setMembershipData] = useState({
    planId: '',
    startDate: new Date().toISOString().split('T')[0],
  });
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchMembers();
    fetchPlans();
  }, [currentPage, searchTerm, statusFilter]);

  const fetchMembers = async () => {
    try {
      setIsLoading(true);
      const response = await membersApi.getAll({
        page: currentPage,
        limit: 10,
        search: searchTerm || undefined,
        status: statusFilter || undefined,
      });
      setMembers(response);
    } catch (error) {
      console.error('Failed to fetch members:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchPlans = async () => {
    try {
      const response = await plansApi.getAll({ limit: 100 });
      setPlans(response.data);
    } catch (error) {
      console.error('Failed to fetch plans:', error);
    }
  };

  const fetchMemberDetails = async (id: string) => {
    try {
      const response = await membersApi.getById(id);
      setMemberDetails(response.data);
    } catch (error) {
      console.error('Failed to fetch member details:', error);
    }
  };

  const handleAdd = () => {
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      dateOfBirth: '',
      gender: '',
      address: '',
      emergencyContact: '',
      emergencyPhone: '',
      notes: '',
    });
    setFormError('');
    setIsAddModalOpen(true);
  };

  const handleView = async (member: Member) => {
    setSelectedMember(member);
    await fetchMemberDetails(member.id);
    setIsViewModalOpen(true);
  };

  const handleEdit = (member: Member) => {
    setSelectedMember(member);
    setFormData({
      firstName: member.firstName,
      lastName: member.lastName,
      email: member.email,
      phone: member.phone || '',
      dateOfBirth: member.dateOfBirth?.split('T')[0] || '',
      gender: member.gender || '',
      address: member.address || '',
      emergencyContact: member.emergencyContact || '',
      emergencyPhone: member.emergencyPhone || '',
      notes: '',
    });
    setFormError('');
    setIsEditModalOpen(true);
  };

  const handleDelete = (member: Member) => {
    setSelectedMember(member);
    setIsDeleteModalOpen(true);
  };

  const handleAddMembership = (member: Member) => {
    setSelectedMember(member);
    setMembershipData({
      planId: plans[0]?.id || '',
      startDate: new Date().toISOString().split('T')[0],
    });
    setIsMembershipModalOpen(true);
  };

  const handleSubmitAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormError('');

    try {
      await membersApi.create(formData as any);
      setIsAddModalOpen(false);
      fetchMembers();
    } catch (error: any) {
      setFormError(error.message || 'Failed to create member');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmitEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMember) return;

    setIsSubmitting(true);
    setFormError('');

    try {
      await membersApi.update(selectedMember.id, formData as any);
      setIsEditModalOpen(false);
      fetchMembers();
    } catch (error: any) {
      setFormError(error.message || 'Failed to update member');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!selectedMember) return;

    setIsSubmitting(true);
    try {
      await membersApi.delete(selectedMember.id);
      setIsDeleteModalOpen(false);
      fetchMembers();
    } catch (error: any) {
      console.error('Failed to delete member:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmitMembership = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMember) return;

    setIsSubmitting(true);
    try {
      await membersApi.addMembership(selectedMember.id, {
        planId: membershipData.planId,
        startDate: new Date(membershipData.startDate).toISOString(),
      });
      setIsMembershipModalOpen(false);
      fetchMembers();
    } catch (error: any) {
      console.error('Failed to add membership:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const columns = [
    {
      key: 'memberNumber',
      header: 'Member #',
      render: (member: Member) => (
        <span className="text-[#F97316] font-bold">{member.memberNumber}</span>
      ),
    },
    {
      key: 'name',
      header: 'Name',
      render: (member: Member) => (
        <div>
          <p className="font-bold">{`${member.firstName} ${member.lastName}`}</p>
          <p className="text-gray-500 text-xs">{member.email}</p>
        </div>
      ),
    },
    {
      key: 'phone',
      header: 'Phone',
      render: (member: Member) => member.phone || '-',
    },
    {
      key: 'currentPlan',
      header: 'Current Plan',
      render: (member: Member) => member.currentPlan || '-',
    },
    {
      key: 'status',
      header: 'Status',
      render: (member: Member) => (
        <span
          className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase border ${
            statusColors[member.status]
          }`}
        >
          {member.status}
        </span>
      ),
    },
    {
      key: 'joinDate',
      header: 'Join Date',
      render: (member: Member) =>
        new Date(member.joinDate).toLocaleDateString(),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black uppercase">Members</h2>
          <p className="text-gray-500 text-sm">Manage gym members and memberships</p>
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center gap-2 bg-[#F97316] text-black px-6 py-3 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-[#fb923c] transition-colors"
        >
          <Plus size={18} />
          Add Member
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        {['', 'ACTIVE', 'INACTIVE', 'EXPIRED', 'SUSPENDED'].map((status) => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${
              statusFilter === status
                ? 'bg-[#F97316] text-black'
                : 'bg-[#1A1A1A] text-gray-400 hover:text-white border border-white/5 hover:border-[#F97316]/30'
            }`}
          >
            {status || 'All'}
          </button>
        ))}
      </div>

      {/* Data Table */}
      <DataTable
        columns={columns}
        data={members?.data || []}
        loading={isLoading}
        pagination={members?.pagination}
        onPageChange={setCurrentPage}
        onSearch={setSearchTerm}
        searchPlaceholder="Search members by name, email, or member number..."
        actions={(member) => (
          <>
            <button
              onClick={() => handleView(member)}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
              title="View"
            >
              <Eye size={16} className="text-gray-400" />
            </button>
            <button
              onClick={() => handleEdit(member)}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
              title="Edit"
            >
              <Edit2 size={16} className="text-gray-400" />
            </button>
            <button
              onClick={() => handleAddMembership(member)}
              className="p-2 rounded-lg bg-white/5 hover:bg-[#F97316]/20 transition-colors"
              title="Add Membership"
            >
              <CreditCard size={16} className="text-[#F97316]" />
            </button>
            {isAdmin && (
              <button
                onClick={() => handleDelete(member)}
                className="p-2 rounded-lg bg-white/5 hover:bg-red-500/20 transition-colors"
                title="Delete"
              >
                <Trash2 size={16} className="text-red-500" />
              </button>
            )}
          </>
        )}
      />

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isAddModalOpen || isEditModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setIsEditModalOpen(false);
        }}
        title={isAddModalOpen ? 'Add New Member' : 'Edit Member'}
        size="lg"
      >
        <form onSubmit={isAddModalOpen ? handleSubmitAdd : handleSubmitEdit}>
          {formError && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-2">
              <AlertCircle size={18} className="text-red-500" />
              <p className="text-red-500 text-sm">{formError}</p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">
                First Name *
              </label>
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) =>
                  setFormData({ ...formData, firstName: e.target.value })
                }
                required
                className="w-full bg-[#0D0D0D] border border-white/5 rounded-xl px-4 py-3 text-white focus:border-[#F97316] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">
                Last Name *
              </label>
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) =>
                  setFormData({ ...formData, lastName: e.target.value })
                }
                required
                className="w-full bg-[#0D0D0D] border border-white/5 rounded-xl px-4 py-3 text-white focus:border-[#F97316] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">
                Email *
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
                className="w-full bg-[#0D0D0D] border border-white/5 rounded-xl px-4 py-3 text-white focus:border-[#F97316] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">
                Phone
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="w-full bg-[#0D0D0D] border border-white/5 rounded-xl px-4 py-3 text-white focus:border-[#F97316] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">
                Date of Birth
              </label>
              <input
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) =>
                  setFormData({ ...formData, dateOfBirth: e.target.value })
                }
                className="w-full bg-[#0D0D0D] border border-white/5 rounded-xl px-4 py-3 text-white focus:border-[#F97316] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">
                Gender
              </label>
              <select
                value={formData.gender}
                onChange={(e) =>
                  setFormData({ ...formData, gender: e.target.value })
                }
                className="w-full bg-[#0D0D0D] border border-white/5 rounded-xl px-4 py-3 text-white focus:border-[#F97316] focus:outline-none"
              >
                <option value="">Select Gender</option>
                <option value="MALE">Male</option>
                <option value="FEMALE">Female</option>
                <option value="OTHER">Other</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">
                Address
              </label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                className="w-full bg-[#0D0D0D] border border-white/5 rounded-xl px-4 py-3 text-white focus:border-[#F97316] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">
                Emergency Contact
              </label>
              <input
                type="text"
                value={formData.emergencyContact}
                onChange={(e) =>
                  setFormData({ ...formData, emergencyContact: e.target.value })
                }
                className="w-full bg-[#0D0D0D] border border-white/5 rounded-xl px-4 py-3 text-white focus:border-[#F97316] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">
                Emergency Phone
              </label>
              <input
                type="tel"
                value={formData.emergencyPhone}
                onChange={(e) =>
                  setFormData({ ...formData, emergencyPhone: e.target.value })
                }
                className="w-full bg-[#0D0D0D] border border-white/5 rounded-xl px-4 py-3 text-white focus:border-[#F97316] focus:outline-none"
              />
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
              {isSubmitting ? 'Saving...' : isAddModalOpen ? 'Add Member' : 'Save Changes'}
            </button>
          </div>
        </form>
      </Modal>

      {/* View Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        title="Member Details"
        size="lg"
      >
        {memberDetails && (
          <div className="space-y-6">
            <div className="flex items-start gap-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#F97316] to-[#fb923c] flex items-center justify-center text-black text-3xl font-black">
                {memberDetails.firstName?.charAt(0)}
                {memberDetails.lastName?.charAt(0)}
              </div>
              <div>
                <h3 className="text-2xl font-black">
                  {memberDetails.firstName} {memberDetails.lastName}
                </h3>
                <p className="text-[#F97316] font-bold">{memberDetails.memberNumber}</p>
                <span
                  className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-bold uppercase ${
                    statusColors[memberDetails.status as keyof typeof statusColors]
                  }`}
                >
                  {memberDetails.status}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-[#0D0D0D] rounded-xl">
                <div className="flex items-center gap-2 text-gray-500 mb-1">
                  <Mail size={14} />
                  <span className="text-xs uppercase font-bold tracking-widest">Email</span>
                </div>
                <p className="text-white font-medium">{memberDetails.email}</p>
              </div>
              <div className="p-4 bg-[#0D0D0D] rounded-xl">
                <div className="flex items-center gap-2 text-gray-500 mb-1">
                  <Phone size={14} />
                  <span className="text-xs uppercase font-bold tracking-widest">Phone</span>
                </div>
                <p className="text-white font-medium">{memberDetails.phone || '-'}</p>
              </div>
              <div className="p-4 bg-[#0D0D0D] rounded-xl">
                <div className="flex items-center gap-2 text-gray-500 mb-1">
                  <Calendar size={14} />
                  <span className="text-xs uppercase font-bold tracking-widest">Join Date</span>
                </div>
                <p className="text-white font-medium">
                  {new Date(memberDetails.joinDate).toLocaleDateString()}
                </p>
              </div>
              <div className="p-4 bg-[#0D0D0D] rounded-xl">
                <div className="flex items-center gap-2 text-gray-500 mb-1">
                  <CreditCard size={14} />
                  <span className="text-xs uppercase font-bold tracking-widest">Current Plan</span>
                </div>
                <p className="text-white font-medium">
                  {memberDetails.memberships?.[0]?.plan?.name || 'No active plan'}
                </p>
              </div>
            </div>

            {memberDetails.memberships?.length > 0 && (
              <div>
                <h4 className="text-lg font-bold mb-3">Membership History</h4>
                <div className="space-y-2">
                  {memberDetails.memberships.map((m: any) => (
                    <div
                      key={m.id}
                      className="p-4 bg-[#0D0D0D] rounded-xl flex items-center justify-between"
                    >
                      <div>
                        <p className="text-white font-bold">{m.plan?.name}</p>
                        <p className="text-gray-500 text-sm">
                          {new Date(m.startDate).toLocaleDateString()} -{' '}
                          {new Date(m.endDate).toLocaleDateString()}
                        </p>
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase ${
                          m.status === 'ACTIVE'
                            ? 'bg-emerald-500/10 text-emerald-500'
                            : 'bg-gray-500/10 text-gray-500'
                        }`}
                      >
                        {m.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Delete Member"
        size="sm"
      >
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-4">
            <Trash2 size={32} className="text-red-500" />
          </div>
          <p className="text-white mb-2">Are you sure you want to delete</p>
          <p className="text-[#F97316] font-bold text-lg mb-4">
            {selectedMember?.firstName} {selectedMember?.lastName}?
          </p>
          <p className="text-gray-500 text-sm mb-6">
            This action cannot be undone. All member data will be permanently removed.
          </p>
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

      {/* Add Membership Modal */}
      <Modal
        isOpen={isMembershipModalOpen}
        onClose={() => setIsMembershipModalOpen(false)}
        title="Add Membership"
        size="md"
      >
        <form onSubmit={handleSubmitMembership}>
          <p className="text-gray-400 mb-6">
            Adding membership for{' '}
            <span className="text-[#F97316] font-bold">
              {selectedMember?.firstName} {selectedMember?.lastName}
            </span>
          </p>

          <div className="space-y-4">
            <div>
              <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">
                Membership Plan *
              </label>
              <select
                value={membershipData.planId}
                onChange={(e) =>
                  setMembershipData({ ...membershipData, planId: e.target.value })
                }
                required
                className="w-full bg-[#0D0D0D] border border-white/5 rounded-xl px-4 py-3 text-white focus:border-[#F97316] focus:outline-none"
              >
                <option value="">Select a plan</option>
                {plans.map((plan) => (
                  <option key={plan.id} value={plan.id}>
                    {plan.name} - ${plan.price}/mo ({plan.duration} days)
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">
                Start Date *
              </label>
              <input
                type="date"
                value={membershipData.startDate}
                onChange={(e) =>
                  setMembershipData({ ...membershipData, startDate: e.target.value })
                }
                required
                className="w-full bg-[#0D0D0D] border border-white/5 rounded-xl px-4 py-3 text-white focus:border-[#F97316] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-6 border-t border-white/5">
            <button
              type="button"
              onClick={() => setIsMembershipModalOpen(false)}
              className="px-6 py-3 rounded-xl border border-white/10 text-gray-400 font-bold text-sm uppercase tracking-wider hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-3 rounded-xl bg-[#F97316] text-black font-bold text-sm uppercase tracking-wider hover:bg-[#fb923c] transition-colors disabled:opacity-50"
            >
              {isSubmitting ? 'Adding...' : 'Add Membership'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default MembersPage;
