import React, { useState, useEffect } from 'react';
import {
  Users,
  Plus,
  Edit2,
  Trash2,
  BookOpen,
  Search,
  ChevronLeft,
  ChevronRight,
  UserCheck,
  AlertCircle,
  BookMarked,
  GraduationCap,
  User,
} from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import useConfirmation from '../../hooks/useConfirmation';
import { useAppDispatch, useAppSelector } from '../../store';
import {
  fetchClasses,
  fetchActiveClasses,
  createClass,
  updateClass,
  deleteClass,
  clearError,
  setCurrentPage,
  setPageSize,
  type SchoolClass,
  type ClassRequest,
} from '../../store/slices/classSlice';
import SubjectAssignmentModal from '../../components/modals/SubjectAssignmentModal';
import ClassDetailsModal from '../../components/modals/ClassDetailsModal';

const ClassManagement: React.FC = () => {
  const dispatch = useAppDispatch();
  const { confirm, ConfirmationModal } = useConfirmation();
  const { classes, loading, error, pagination } = useAppSelector(state => state.classes);

  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showSubjectModal, setShowSubjectModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedClass, setSelectedClass] = useState<SchoolClass | null>(null);
  const [formData, setFormData] = useState<ClassRequest>({
    className: '',
    section: '',
    classLevel: 1,
    capacity: 30,
    roomNumber: '',
    academicYear: new Date().getFullYear().toString(),
    description: '',
  });

  useEffect(() => {
    dispatch(fetchClasses({ page: pagination.currentPage, size: pagination.pageSize }));
    dispatch(fetchActiveClasses());
  }, [dispatch, pagination.currentPage, pagination.pageSize]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const filteredClasses = classes.filter(
    (cls) =>
      cls.className.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cls.section.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cls.roomNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddClass = () => {
    setFormData({
      className: '',
      section: '',
      classLevel: 1,
      capacity: 30,
      roomNumber: '',
      academicYear: new Date().getFullYear().toString(),
      description: '',
    });
    setShowAddModal(true);
  };

  const handleEditClass = (cls: SchoolClass) => {
    setSelectedClass(cls);
    setFormData({
      className: cls.className,
      section: cls.section,
      classLevel: cls.classLevel,
      capacity: cls.capacity,
      roomNumber: cls.roomNumber,
      academicYear: cls.academicYear,
      description: cls.description || '',
    });
    setShowEditModal(true);
  };

  const handleSubmitAdd = async () => {
    if (!formData.className.trim() || !formData.section.trim()) {
      toast.error('Class name and section are required');
      return;
    }

    try {
      await dispatch(createClass(formData)).unwrap();
      toast.success('Class created successfully');
      setShowAddModal(false);
      dispatch(fetchClasses({ page: pagination.currentPage, size: pagination.pageSize }));
    } catch (error: any) {
      toast.error(error || 'Failed to create class');
    }
  };

  const handleSubmitEdit = async () => {
    if (!selectedClass || !formData.className.trim() || !formData.section.trim()) {
      toast.error('Class name and section are required');
      return;
    }

    try {
      await dispatch(updateClass({ id: selectedClass.id, data: formData })).unwrap();
      toast.success('Class updated successfully');
      setShowEditModal(false);
      dispatch(fetchClasses({ page: pagination.currentPage, size: pagination.pageSize }));
    } catch (error: any) {
      toast.error(error || 'Failed to update class');
    }
  };

  const handleAssignSubjects = (cls: SchoolClass) => {
    setSelectedClass(cls);
    setShowSubjectModal(true);
  };

  const handleViewDetails = (cls: SchoolClass) => {
    setSelectedClass(cls);
    setShowDetailsModal(true);
  };

  const handleDeleteClass = (cls: SchoolClass) => {
    confirm(
      `Are you sure you want to delete class "${cls.className} - ${cls.section}"? This action cannot be undone.`,
      async () => {
        try {
          await dispatch(deleteClass(cls.id)).unwrap();
          toast.success(`Class "${cls.className} - ${cls.section}" deleted successfully`);
          setTimeout(() => {
            dispatch(fetchClasses({ page: pagination.currentPage, size: pagination.pageSize }));
          }, 500);
        } catch (error: any) {
          toast.error(error || `Failed to delete class "${cls.className} - ${cls.section}"`);
        }
      },
      {
        title: 'Delete Class',
        confirmText: 'Delete',
        cancelText: 'Cancel',
        type: 'danger',
      }
    );
  };

  const handlePageChange = (newPage: number) => {
    dispatch(setCurrentPage(newPage));
  };

  const handlePageSizeChange = (newSize: number) => {
    dispatch(setPageSize(newSize));
    dispatch(setCurrentPage(0));
  };

  const getOccupancyColor = (percentage: number) => {
    if (percentage >= 90) return 'text-red-600 bg-red-50';
    if (percentage >= 70) return 'text-yellow-600 bg-yellow-50';
    return 'text-green-600 bg-green-50';
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                  <BookOpen className="w-8 h-8 text-blue-600" />
                  Class Management
                </h1>
                <p className="text-gray-600 mt-2">Manage all classes, sections, and capacity</p>
              </div>
              <button
                onClick={handleAddClass}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-5 h-5" />
                Add Class
              </button>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Classes</p>
                  <p className="text-3xl font-bold text-gray-900">{pagination.totalElements}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Classes</p>
                  <p className="text-3xl font-bold text-gray-900">{classes.filter(c => c.isActive).length}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Class Teachers</p>
                  <p className="text-3xl font-bold text-gray-900">{classes.filter(c => c.classTeacherName).length}</p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <User className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Students</p>
                  <p className="text-3xl font-bold text-gray-900">{classes.reduce((sum, c) => sum + (c.currentStudents || 0), 0)}</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Search and Pagination Controls */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex gap-4 flex-1">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search classes..."
                    value={searchTerm}
                    onChange={handleSearch}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option value="">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <label className="text-sm text-gray-600">Show:</label>
                  <select
                    value={pagination.pageSize}
                    onChange={(e) => handlePageSizeChange(Number(e.target.value))}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={20}>20</option>
                    <option value={50}>50</option>
                  </select>
                </div>
                <div className="text-sm text-gray-600">
                  Total: <span className="font-semibold">{pagination.totalElements}</span> classes
                </div>
              </div>
            </div>
          </div>

          {/* Classes List */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>
            ) : filteredClasses.length === 0 ? (
              <div className="text-center py-12">
                <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No classes found</p>
                <p className="text-gray-400 text-sm mt-2">
                  {searchTerm ? 'Try a different search term' : 'Click "Add Class" to create your first class'}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        CLASS
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        SECTION
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        LEVEL
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        CAPACITY
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        STUDENTS
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        CLASS TEACHER
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        STATUS
                      </th>
                      <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        ACTIONS
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredClasses.map((cls) => (
                      <tr key={cls.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-4 h-4 bg-blue-600 text-white rounded flex items-center justify-center text-xs font-bold">
                              📄
                            </div>
                            <div>
                              <div className="font-medium text-gray-900">
                                {cls.className}
                              </div>
                              <div className="text-sm text-gray-500">
                                {cls.academicYear}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">{cls.section || 'N/A'}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">{cls.classLevel}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">{cls.capacity}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">{cls.currentStudents || 0}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">{cls.classTeacherName || 'Not Assigned'}</div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                            cls.isActive 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {cls.isActive ? 'ACTIVE' : 'INACTIVE'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleAssignSubjects(cls)}
                              className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                              title="Assign Subjects"
                            >
                              <BookMarked className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleEditClass(cls)}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                              title="Edit Class"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleViewDetails(cls)}
                              className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                              title="View Class Details"
                            >
                              <Users className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteClass(cls)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Delete Class"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Pagination */}
            {!loading && filteredClasses.length > 0 && (
              <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600">
                    Showing {pagination.currentPage * pagination.pageSize + 1} to{' '}
                    {Math.min((pagination.currentPage + 1) * pagination.pageSize, pagination.totalElements)} of{' '}
                    {pagination.totalElements} classes
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handlePageChange(pagination.currentPage - 1)}
                      disabled={pagination.currentPage === 0}
                      className="p-2 rounded-lg border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <span className="text-sm text-gray-600">
                      Page {pagination.currentPage + 1} of {pagination.totalPages}
                    </span>
                    <button
                      onClick={() => handlePageChange(pagination.currentPage + 1)}
                      disabled={pagination.currentPage >= pagination.totalPages - 1}
                      className="p-2 rounded-lg border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add/Edit Class Modal */}
      {(showAddModal || showEditModal) && (
        <ClassFormModal
          show={showAddModal || showEditModal}
          onClose={() => {
            setShowAddModal(false);
            setShowEditModal(false);
            setSelectedClass(null);
          }}
          onSubmit={showAddModal ? handleSubmitAdd : handleSubmitEdit}
          formData={formData}
          setFormData={setFormData}
          title={showAddModal ? 'Add New Class' : 'Edit Class'}
          submitText={showAddModal ? 'Create Class' : 'Update Class'}
        />
      )}

      {/* Subject Assignment Modal */}
      {showSubjectModal && selectedClass && (
        <SubjectAssignmentModal
          show={showSubjectModal}
          classId={selectedClass.id}
          className={`${selectedClass.className} - ${selectedClass.section}`}
          onClose={() => {
            setShowSubjectModal(false);
            setSelectedClass(null);
          }}
          onSuccess={() => {
            dispatch(fetchClasses({ page: pagination.currentPage, size: pagination.pageSize }));
          }}
        />
      )}

      {/* Class Details Modal */}
      {showDetailsModal && selectedClass && (
        <ClassDetailsModal
          show={showDetailsModal}
          classItem={selectedClass}
          onClose={() => {
            setShowDetailsModal(false);
            setSelectedClass(null);
          }}
        />
      )}

      <Toaster
        position="top-center"
        reverseOrder={false}
        gutter={8}
        containerStyle={{
          zIndex: 10000,
        }}
        toastOptions={{
          duration: 5000,
          style: {
            background: '#363636',
            color: '#fff',
            borderRadius: '10px',
            padding: '16px 24px',
            fontSize: '15px',
            fontWeight: '500',
            zIndex: 10000,
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)',
          },
          success: {
            duration: 3000,
            style: {
              background: '#10b981',
              color: '#fff',
              zIndex: 10000,
            },
            iconTheme: {
              primary: '#fff',
              secondary: '#10b981',
            },
          },
          error: {
            duration: 5000,
            style: {
              background: '#ef4444',
              color: '#fff',
              zIndex: 10000,
            },
            iconTheme: {
              primary: '#fff',
              secondary: '#ef4444',
            },
          },
        }}
      />
      <ConfirmationModal />
    </>
  );
};

export default ClassManagement;

// Class Form Modal Component
interface ClassFormModalProps {
  show: boolean;
  onClose: () => void;
  onSubmit: () => void;
  formData: ClassRequest;
  setFormData: React.Dispatch<React.SetStateAction<ClassRequest>>;
  title: string;
  submitText: string;
}

const ClassFormModal: React.FC<ClassFormModalProps> = ({
  show,
  onClose,
  onSubmit,
  formData,
  setFormData,
  title,
  submitText,
}) => {
  if (!show) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'classLevel' || name === 'capacity' ? parseInt(value) || 0 : value,
    }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60] p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 z-10">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Class Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Class Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="className"
                value={formData.className}
                onChange={handleChange}
                placeholder="e.g., Mathematics, Science"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {/* Section */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Section <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="section"
                value={formData.section}
                onChange={handleChange}
                placeholder="e.g., A, B, C"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {/* Class Level */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Class Level <span className="text-red-500">*</span>
              </label>
              <select
                name="classLevel"
                value={formData.classLevel}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                {Array.from({ length: 12 }, (_, i) => i + 1).map((level) => (
                  <option key={level} value={level}>
                    Level {level}
                  </option>
                ))}
              </select>
            </div>

            {/* Capacity */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Capacity <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                name="capacity"
                value={formData.capacity}
                onChange={handleChange}
                min="1"
                max="100"
                placeholder="30"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {/* Room Number */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Room Number <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="roomNumber"
                value={formData.roomNumber}
                onChange={handleChange}
                placeholder="e.g., 101, A-205"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {/* Academic Year */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Academic Year <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="academicYear"
                value={formData.academicYear}
                onChange={handleChange}
                placeholder="2024"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {/* Description */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
                placeholder="Optional class description..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 bg-gray-50 px-6 py-4 border-t border-gray-200 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onSubmit}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            {submitText}
          </button>
        </div>
      </div>
    </div>
  );
};

