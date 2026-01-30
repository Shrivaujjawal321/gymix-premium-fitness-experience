import React, { useState, useEffect } from 'react';
import {
  Plus,
  Edit2,
  Trash2,
  Mail,
  Phone,
  Award,
  Clock,
  Dumbbell,
  DollarSign,
} from 'lucide-react';
import Modal from '../../components/admin/Modal';
import { trainersApi, Trainer } from '../../services/api';

const statusColors = {
  ACTIVE: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  INACTIVE: 'bg-gray-500/10 text-gray-500 border-gray-500/20',
};

const TrainersPage: React.FC = () => {
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null);
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    specializations: '',
    certifications: '',
    experience: '',
    salary: '',
    bio: '',
  });

  useEffect(() => {
    fetchTrainers();
  }, []);

  const fetchTrainers = async () => {
    try {
      setIsLoading(true);
      const response = await trainersApi.getAll({ includeInactive: true });
      setTrainers(response.data || []);
    } catch (error) {
      console.error('Failed to fetch trainers:', error);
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
      specializations: '',
      certifications: '',
      experience: '',
      salary: '',
      bio: '',
    });
    setFormError('');
  };

  const handleAdd = () => {
    resetForm();
    setIsAddModalOpen(true);
  };

  const handleEdit = (trainer: Trainer) => {
    setSelectedTrainer(trainer);
    setFormData({
      firstName: trainer.firstName,
      lastName: trainer.lastName,
      email: trainer.email,
      phone: trainer.phone || '',
      specializations: trainer.specializations?.join(', ') || '',
      certifications: trainer.certifications?.join(', ') || '',
      experience: trainer.experience ? String(trainer.experience) : '',
      salary: trainer.salary ? String(trainer.salary) : '',
      bio: trainer.bio || '',
    });
    setIsEditModalOpen(true);
  };

  const handleDelete = (trainer: Trainer) => {
    setSelectedTrainer(trainer);
    setIsDeleteModalOpen(true);
  };

  const handleSubmitAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setIsSubmitting(true);

    try {
      await trainersApi.create({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        specializations: formData.specializations.split(',').map(s => s.trim()).filter(Boolean),
        certifications: formData.certifications.split(',').map(c => c.trim()).filter(Boolean),
        experience: formData.experience ? parseInt(formData.experience) : undefined,
        salary: formData.salary ? parseFloat(formData.salary) : undefined,
        bio: formData.bio || undefined,
      });
      setIsAddModalOpen(false);
      fetchTrainers();
    } catch (error: any) {
      setFormError(error.message || 'Failed to add trainer');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmitEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTrainer) return;

    setFormError('');
    setIsSubmitting(true);

    try {
      await trainersApi.update(selectedTrainer.id, {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        specializations: formData.specializations.split(',').map(s => s.trim()).filter(Boolean),
        certifications: formData.certifications.split(',').map(c => c.trim()).filter(Boolean),
        experience: formData.experience ? parseInt(formData.experience) : undefined,
        salary: formData.salary ? parseFloat(formData.salary) : undefined,
        bio: formData.bio || undefined,
      });
      setIsEditModalOpen(false);
      fetchTrainers();
    } catch (error: any) {
      setFormError(error.message || 'Failed to update trainer');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!selectedTrainer) return;

    setIsSubmitting(true);
    try {
      await trainersApi.delete(selectedTrainer.id);
      setIsDeleteModalOpen(false);
      fetchTrainers();
    } catch (error: any) {
      console.error('Failed to delete trainer:', error);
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
          <h1 className="text-2xl md:text-3xl font-black uppercase">Trainers</h1>
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold uppercase tracking-wider text-sm px-6 py-3 rounded-lg transition-all"
        >
          <Plus size={18} />
          Add Trainer
        </button>
      </div>

      {/* Trainers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {trainers.map((trainer) => (
          <div
            key={trainer.id}
            className={`bg-zinc-900 rounded-xl border overflow-hidden transition-all hover:-translate-y-1 ${
              trainer.status === 'ACTIVE'
                ? 'border-zinc-800 hover:border-orange-500/30'
                : 'border-zinc-800/50 opacity-60'
            }`}
          >
            {/* Header Area */}
            <div className="h-24 bg-gradient-to-br from-orange-500/20 to-orange-500/5 relative">
              <div className="absolute -bottom-8 left-6">
                <div className="w-16 h-16 rounded-full bg-zinc-900 border-4 border-zinc-900 flex items-center justify-center">
                  <span className="text-2xl font-bold text-orange-500">
                    {trainer.firstName.charAt(0)}
                  </span>
                </div>
              </div>
              <div className="absolute top-3 right-3">
                <span
                  className={`px-2 py-1 rounded-full text-xs font-bold border ${
                    statusColors[trainer.status as keyof typeof statusColors] || statusColors.INACTIVE
                  }`}
                >
                  {trainer.status}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 pt-12">
              <h3 className="text-xl font-bold text-white">
                {trainer.firstName} {trainer.lastName}
              </h3>
              <p className="text-orange-500 text-sm mb-4">{trainer.trainerId}</p>

              {/* Specializations */}
              {trainer.specializations && trainer.specializations.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {trainer.specializations.slice(0, 3).map((spec, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-zinc-800 rounded-lg text-xs text-gray-400"
                    >
                      {spec}
                    </span>
                  ))}
                  {trainer.specializations.length > 3 && (
                    <span className="px-2 py-1 text-xs text-gray-500">
                      +{trainer.specializations.length - 3}
                    </span>
                  )}
                </div>
              )}

              {/* Info */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-3 text-gray-400">
                  <Clock size={14} />
                  <span className="text-sm">{trainer.experience || 0} years experience</span>
                </div>
                <div className="flex items-center gap-3 text-gray-400">
                  <Award size={14} />
                  <span className="text-sm truncate">
                    {trainer.certifications?.[0] || 'No certifications'}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-gray-400">
                  <Mail size={14} />
                  <span className="text-sm truncate">{trainer.email}</span>
                </div>
              </div>

              {/* Salary */}
              <div className="pt-4 border-t border-zinc-800 mb-4">
                <p className="text-gray-500 text-xs uppercase tracking-wider">Salary</p>
                <p className="text-white font-bold flex items-center gap-1">
                  <DollarSign size={14} className="text-orange-500" />
                  {formatCurrency(trainer.salary)}
                </p>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleEdit(trainer)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-zinc-700 text-gray-400 hover:border-orange-500 hover:text-orange-500 transition-all text-sm"
                >
                  <Edit2 size={16} />
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(trainer)}
                  className="p-3 rounded-lg border border-zinc-700 text-gray-400 hover:border-red-500 hover:text-red-400 transition-all"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}

        {trainers.length === 0 && (
          <div className="col-span-full text-center py-16">
            <Dumbbell size={48} className="mx-auto text-gray-600 mb-4" />
            <p className="text-gray-500">No trainers found</p>
            <button
              onClick={handleAdd}
              className="mt-4 text-orange-500 hover:text-orange-400"
            >
              Add your first trainer
            </button>
          </div>
        )}
      </div>

      {/* Add Modal */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add New Trainer">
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
              <label className="block text-gray-400 text-sm mb-2">Experience (years)</label>
              <input
                type="number"
                min="0"
                value={formData.experience}
                onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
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
          <div>
            <label className="block text-gray-400 text-sm mb-2">Specializations (comma-separated)</label>
            <input
              type="text"
              value={formData.specializations}
              onChange={(e) => setFormData({ ...formData, specializations: e.target.value })}
              placeholder="Strength Training, HIIT, Yoga"
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-white focus:border-orange-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-gray-400 text-sm mb-2">Certifications (comma-separated)</label>
            <input
              type="text"
              value={formData.certifications}
              onChange={(e) => setFormData({ ...formData, certifications: e.target.value })}
              placeholder="NASM-CPT, CrossFit Level 2"
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-white focus:border-orange-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-gray-400 text-sm mb-2">Bio</label>
            <textarea
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              rows={3}
              placeholder="Brief biography..."
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-white focus:border-orange-500 outline-none resize-none"
            />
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
              {isSubmitting ? 'Adding...' : 'Add Trainer'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Edit Modal */}
      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Trainer">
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
              <label className="block text-gray-400 text-sm mb-2">Experience (years)</label>
              <input
                type="number"
                min="0"
                value={formData.experience}
                onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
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
          <div>
            <label className="block text-gray-400 text-sm mb-2">Specializations (comma-separated)</label>
            <input
              type="text"
              value={formData.specializations}
              onChange={(e) => setFormData({ ...formData, specializations: e.target.value })}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-white focus:border-orange-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-gray-400 text-sm mb-2">Certifications (comma-separated)</label>
            <input
              type="text"
              value={formData.certifications}
              onChange={(e) => setFormData({ ...formData, certifications: e.target.value })}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-white focus:border-orange-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-gray-400 text-sm mb-2">Bio</label>
            <textarea
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              rows={3}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-white focus:border-orange-500 outline-none resize-none"
            />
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
      <Modal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} title="Delete Trainer">
        <div className="space-y-4">
          <p className="text-gray-400">
            Are you sure you want to delete{' '}
            <span className="text-white font-bold">
              {selectedTrainer?.firstName} {selectedTrainer?.lastName}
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

export default TrainersPage;
