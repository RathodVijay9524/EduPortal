import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  BookOpen, 
  CheckCircle, 
  GraduationCap, 
  Building2,
  ClipboardList,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import useConfirmation from '../../hooks/useConfirmation';
import { useAppDispatch, useAppSelector } from '../../store';
import {
  fetchSubjects,
  fetchActiveSubjects,
  createSubject,
  updateSubject,
  deleteSubject,
  searchSubjects,
  setCurrentPage,
  setPageSize,
  clearError,
  type Subject,
  type SubjectRequest,
} from '../../store/slices/subjectSlice';

const SubjectsManagement: React.FC = () => {
  const dispatch = useAppDispatch();
  const { confirm, ConfirmationModal } = useConfirmation();
  const { subjects, activeSubjects, loading, error, pagination } = useAppSelector(state => state.subjects);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [formData, setFormData] = useState<SubjectRequest>({
    subjectCode: '',
    subjectName: '',
    description: '',
    type: 'CORE',
    credits: 1,
    totalMarks: 100,
    passingMarks: 35,
    department: '',
    status: 'ACTIVE',
  });

  useEffect(() => {
    dispatch(fetchSubjects({ page: pagination.currentPage, size: pagination.pageSize }));
    dispatch(fetchActiveSubjects());
  }, [dispatch, pagination.currentPage, pagination.pageSize]);

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    if (value.trim()) {
      dispatch(searchSubjects(value));
    } else {
      dispatch(fetchSubjects({ page: pagination.currentPage, size: pagination.pageSize }));
    }
  };

  const filteredSubjects = subjects.filter(subject => {
    const matchesSearch = subject.subjectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         subject.subjectCode.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = !selectedType || subject.type === selectedType;
    const matchesDepartment = !selectedDepartment || subject.department === selectedDepartment;
    return matchesSearch && matchesType && matchesDepartment;
  });

  const getSubjectTypeBadge = (type: string) => {
    const types: Record<string, string> = {
      CORE: 'bg-blue-100 text-blue-800 border-blue-200',
      ELECTIVE: 'bg-green-100 text-green-800 border-green-200',
      EXTRA_CURRICULAR: 'bg-purple-100 text-purple-800 border-purple-200',
      OPTIONAL: 'bg-orange-100 text-orange-800 border-orange-200',
    };
    return types[type] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getStatusBadge = (status: string) => {
    const statuses: Record<string, string> = {
      ACTIVE: 'bg-green-100 text-green-800 border-green-200',
      INACTIVE: 'bg-red-100 text-red-800 border-red-200',
      ARCHIVED: 'bg-gray-100 text-gray-800 border-gray-200',
    };
    return statuses[status] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const handleAddSubject = () => {
    setFormData({
      subjectCode: '',
      subjectName: '',
      description: '',
      type: 'CORE',
      credits: 1,
      totalMarks: 100,
      passingMarks: 35,
      department: '',
      status: 'ACTIVE',
    });
    setShowAddModal(true);
  };

  const handleEditSubject = (subject: Subject) => {
    setFormData({
      subjectCode: subject.subjectCode,
      subjectName: subject.subjectName,
      description: subject.description || '',
      type: subject.type,
      credits: subject.credits,
      totalMarks: subject.totalMarks,
      passingMarks: subject.passingMarks,
      department: subject.department || '',
      status: subject.status,
    });
    setSelectedSubject(subject);
    setShowEditModal(true);
  };

  const handleSubmitAdd = async () => {
    try {
      // Validate required fields
      if (!formData.subjectCode.trim()) {
        toast.error('Subject code is required');
        return;
      }
      if (!formData.subjectName.trim()) {
        toast.error('Subject name is required');
        return;
      }
      if (!formData.type) {
        toast.error('Subject type is required');
        return;
      }
      if (!formData.status) {
        toast.error('Subject status is required');
        return;
      }

      await dispatch(createSubject(formData)).unwrap();
      toast.success('Subject created successfully');
      setShowAddModal(false);
      dispatch(fetchSubjects({ page: pagination.currentPage, size: pagination.pageSize }));
    } catch (error: any) {
      toast.error(error || 'Failed to create subject');
    }
  };

  const handleSubmitEdit = async () => {
    if (!selectedSubject) return;
    try {
      await dispatch(updateSubject({ id: selectedSubject.id, data: formData })).unwrap();
      toast.success('Subject updated successfully');
      setShowEditModal(false);
      setSelectedSubject(null);
      dispatch(fetchSubjects({ page: pagination.currentPage, size: pagination.pageSize }));
    } catch (error: any) {
      toast.error(error || 'Failed to update subject');
    }
  };

  const handleDeleteSubject = (subject: Subject) => {
    confirm(
      `Are you sure you want to delete subject "${subject.subjectName}"? This action cannot be undone.`,
      async () => {
        try {
          await dispatch(deleteSubject(subject.id)).unwrap();
          toast.success(`Subject "${subject.subjectName}" deleted successfully`);
          dispatch(fetchSubjects({ page: pagination.currentPage, size: pagination.pageSize }));
        } catch (error: any) {
          toast.error(error || `Failed to delete subject "${subject.subjectName}"`);
        }
      },
      {
        title: 'Delete Subject',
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

  // Get unique departments and types for filters
  const departments = Array.from(new Set(subjects.map(s => s.department).filter(Boolean)));
  const types = Array.from(new Set(subjects.map(s => s.type)));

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
                  Subjects
                </h1>
                <p className="text-gray-600 mt-2">Manage all subjects and departments</p>
              </div>
              <button
                onClick={handleAddSubject}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-5 h-5" />
                Add Subject
              </button>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Subjects</p>
                  <p className="text-3xl font-bold text-gray-900">{pagination.totalElements}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <ClipboardList className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Subjects</p>
                  <p className="text-3xl font-bold text-gray-900">{activeSubjects.length}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
    <div>
                  <p className="text-sm font-medium text-gray-600">Core Subjects</p>
                  <p className="text-3xl font-bold text-gray-900">{subjects.filter(s => s.type === 'CORE').length}</p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
        <div>
                  <p className="text-sm font-medium text-gray-600">Departments</p>
                  <p className="text-3xl font-bold text-gray-900">{departments.length}</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-purple-600" />
                </div>
              </div>
        </div>
      </div>

          {/* Search and Filters */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex gap-4 flex-1">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
            placeholder="Search subjects..."
                    value={searchTerm}
                    onChange={(e) => handleSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">All Types</option>
                  {types.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
                <select
                  value={selectedDepartment}
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">All Departments</option>
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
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
                  Total: <span className="font-semibold">{pagination.totalElements}</span> subjects
                </div>
              </div>
            </div>
        </div>

          {/* Subjects Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>
            ) : filteredSubjects.length === 0 ? (
              <div className="text-center py-12">
                <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No subjects found</p>
                <p className="text-gray-400 text-sm mt-2">
                  {searchTerm ? 'Try a different search term' : 'Click "Add Subject" to create your first subject'}
                </p>
              </div>
            ) : (
        <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        SUBJECT
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        CODE
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        TYPE
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        DEPARTMENT
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        CREDITS
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        MARKS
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
                    {filteredSubjects.map((subject) => (
                      <tr key={subject.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-4 h-4 bg-blue-600 text-white rounded flex items-center justify-center text-xs font-bold">
                              📄
                        </div>
                            <div>
                              <div className="font-medium text-gray-900">
                                {subject.subjectName}
                      </div>
                              <div className="text-sm text-gray-500">
                                {subject.description || `${subject.subjectName} Language`}
                      </div>
                    </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">{subject.subjectCode}</div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getSubjectTypeBadge(subject.type)}`}>
                            {subject.type}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">{subject.department || 'General'}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">{subject.credits}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">{subject.passingMarks}/{subject.totalMarks}</div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getStatusBadge(subject.status)}`}>
                            {subject.status}
                          </span>
                  </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleEditSubject(subject)}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                              title="Edit Subject"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteSubject(subject)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Delete Subject"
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
            {!loading && filteredSubjects.length > 0 && (
              <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600">
                    Showing {pagination.currentPage * pagination.pageSize + 1} to{' '}
                    {Math.min((pagination.currentPage + 1) * pagination.pageSize, pagination.totalElements)} of{' '}
                    {pagination.totalElements} subjects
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

      {/* Add/Edit Subject Modal */}
      {(showAddModal || showEditModal) && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60] p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 rounded-t-xl">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">
                  {showAddModal ? 'Add New Subject' : 'Edit Subject'}
                </h2>
                <button
                  onClick={() => {
                    setShowAddModal(false);
                    setShowEditModal(false);
                    setSelectedSubject(null);
                  }}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <span className="text-2xl">&times;</span>
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subject Code</label>
                  <input
                    type="text"
                    value={formData.subjectCode}
                    onChange={(e) => setFormData({ ...formData, subjectCode: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., VJ-ENG1-5"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subject Name</label>
                  <input
                    type="text"
                    value={formData.subjectName}
                    onChange={(e) => setFormData({ ...formData, subjectName: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., English"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="CORE">CORE</option>
                    <option value="ELECTIVE">ELECTIVE</option>
                    <option value="EXTRA_CURRICULAR">EXTRA_CURRICULAR</option>
                    <option value="OPTIONAL">OPTIONAL</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                  <input
                    type="text"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., Languages"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Credits</label>
                  <input
                    type="number"
                    value={formData.credits}
                    onChange={(e) => setFormData({ ...formData, credits: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    min="1"
                    max="10"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Total Marks</label>
                  <input
                    type="number"
                    value={formData.totalMarks}
                    onChange={(e) => setFormData({ ...formData, totalMarks: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    min="1"
                    max="1000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Passing Marks</label>
                  <input
                    type="number"
                    value={formData.passingMarks}
                    onChange={(e) => setFormData({ ...formData, passingMarks: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    min="1"
                    max={formData.totalMarks}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="ACTIVE">ACTIVE</option>
                    <option value="INACTIVE">INACTIVE</option>
                    <option value="ARCHIVED">ARCHIVED</option>
                  </select>
                </div>
              </div>
              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  placeholder="Subject description..."
                />
              </div>
            </div>

            <div className="sticky bottom-0 bg-gray-50 px-6 py-4 border-t border-gray-200 flex justify-end gap-3 rounded-b-xl">
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setShowEditModal(false);
                  setSelectedSubject(null);
                }}
                className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={showAddModal ? handleSubmitAdd : handleSubmitEdit}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                {showAddModal ? 'Create Subject' : 'Update Subject'}
              </button>
            </div>
          </div>
    </div>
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

export default SubjectsManagement;



