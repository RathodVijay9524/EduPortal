import React, { useState, useEffect } from 'react';
import { Plus, Search, Eye, Trash2, Users, CheckCircle, X, Clock, BookOpen, UserCog, Pause, RotateCcw, HardDrive } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import AddUserModal from '../../components/modals/AddUserModal';
import api from '../../services/api';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Badge from '../../components/common/Badge';
import { useAppDispatch, useAppSelector } from '../../store';
import { selectUser } from '../../store/slices/authSlice';
import {
  fetchStudents,
  searchStudents,
  setFilters,
  clearError,
  deleteStudent,
  restoreStudent,
  hardDeleteStudent,
  updateStudentStatus,
} from '../../store/slices/studentsSlice';
import type { Student } from '../../store/slices/studentsSlice';
import StudentDetailsModal from '../../components/modals/StudentDetailsModal';
import RoleEditorModal from '../../components/modals/RoleEditorModal';
import ClassAssignmentModal from '../../components/modals/ClassAssignmentModal';
import useConfirmation from '../../hooks/useConfirmation';

const StudentsManagement: React.FC = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);
  const { 
    students, 
    loading, 
    error, 
    pagination, 
    filters
  } = useAppSelector(state => state.students);
  
  // Custom confirmation hook
  const { confirm, ConfirmationModal } = useConfirmation();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'deleted' | 'expired'>('all');
  const [selectedRole, setSelectedRole] = useState<'all' | 'students' | 'parents' | 'teachers'>('all');
  
  // Modal states
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [showClassModal, setShowClassModal] = useState(false);
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [modalStudent, setModalStudent] = useState<Student | null>(null);

  // Filter students by active tab (status) and selected role
  const filteredStudents = students.filter(worker => {
    // Handle both isDeleted and deleted properties (backend might return either)
    const isDeleted = worker.isDeleted || (worker as any).deleted || false;
    
    // First filter by status tab (All, Active, Deleted, Expired)
    let matchesStatus = true;
    if (activeTab !== 'all') {
      switch (activeTab) {
        case 'active':
          matchesStatus = !isDeleted && worker.accountStatus?.isActive === true;
          break;
        case 'deleted':
          matchesStatus = isDeleted === true;
          break;
        case 'expired':
          matchesStatus = !isDeleted && worker.accountStatus?.isActive === false;
          break;
        default:
          matchesStatus = true;
      }
    }
    
    if (!matchesStatus) return false;

    // Then filter by role (All, Students, Parents, Teachers)
    if (selectedRole === 'all') return true;
    
    if (!worker.roles || !Array.isArray(worker.roles)) {
      console.log('❌ Worker has no roles:', worker.name);
      return false;
    }
    
    const hasRole = worker.roles.some(role => {
      const roleName = typeof role === 'string' ? role : (role?.name || '');
      
      let matches = false;
      switch (selectedRole) {
        case 'students':
          matches = roleName === 'ROLE_STUDENT' || roleName.includes('ROLE_STUDENT');
          break;
        case 'parents':
          matches = roleName === 'ROLE_PARENT' || roleName.includes('ROLE_PARENT');
          break;
        case 'teachers':
          matches = roleName === 'ROLE_TEACHER' || roleName.includes('ROLE_TEACHER');
          break;
        default:
          matches = true;
      }
      
      if (matches) {
        console.log(`✅ Found ${selectedRole}: ${worker.name} with role: ${roleName}`);
      }
      
      return matches;
    });
    
    if (!hasRole) {
      console.log(`❌ ${worker.name} roles:`, worker.roles.map(r => typeof r === 'string' ? r : r?.name));
    }
    
    return hasRole;
  });

  console.log(`🔍 Filtering by tab: ${activeTab}, role: ${selectedRole}`);
  console.log(`📊 Total workers: ${students.length}`);
  console.log(`📊 Filtered workers: ${filteredStudents.length}`);

  // Load students on component mount and when filters change
  useEffect(() => {
    if (user?.id) {
      console.log('🔄 Loading students with filters:', filters);
      if (searchQuery.trim()) {
        dispatch(searchStudents(filters));
      } else {
        dispatch(fetchStudents(filters));
      }
    }
  }, [dispatch, user?.id, filters]);

  // Handle search with debounce
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchQuery.trim()) {
        dispatch(setFilters({ keyword: searchQuery, page: 0 }));
      } else {
        dispatch(setFilters({ keyword: '', page: 0 }));
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchQuery, dispatch]);

  const handleTabChange = (tab: 'all' | 'active' | 'deleted' | 'expired') => {
    console.log('🔄 Tab changed to:', tab);
    setActiveTab(tab);
    setSearchQuery(''); // Clear search when changing tabs
    
    // Don't send any filters to backend - we'll filter on frontend
    // Just keep the current filters as is
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    dispatch(setFilters({ keyword: '', page: 0 }));
  };

  const handlePageChange = (page: number) => {
    dispatch(setFilters({ page }));
  };

  const handleAddStudent = () => {
    setShowAddUserModal(true);
  };

  const handleCreateUser = async (userData: any) => {
    const toastId = toast.loading('Creating user...');
    try {
      const response = await api.post('/api/v1/workers', userData);
      
      if (response.status === 200 || response.status === 201) {
        // Refresh the students list
        dispatch(fetchStudents(filters));
        
        // Show success toast
        toast.success(
          `User created successfully! Username: ${userData.username}`,
          { id: toastId, duration: 4000 }
        );
      } else {
        throw new Error(response.data?.message || 'Failed to create user');
      }
    } catch (error: any) {
      console.error('Error creating user:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to create user';
      toast.error(errorMessage, { id: toastId, duration: 4000 });
      throw error; // Re-throw to let the modal handle the error state
    }
  };

  // Helper function to check if user is a student
  const isStudent = (worker: any) => {
    if (!worker.roles || !Array.isArray(worker.roles)) {
      return false;
    }
    return worker.roles.some((role: any) => {
      const roleName = typeof role === 'string' ? role : (role?.name || '');
      return roleName === 'ROLE_STUDENT' || roleName.includes('ROLE_STUDENT');
    });
  };


  const handleDeleteStudent = async (student: Student) => {
    confirm(
      `Are you sure you want to delete ${student.name}? This action will move them to the deleted tab.`,
      async () => {
        const toastId = toast.loading(`Deleting ${student.name}...`);
        try {
          await dispatch(deleteStudent(student.id));
          // Refresh the data after soft delete
          dispatch(fetchStudents(filters));
          toast.success(`${student.name} has been deleted successfully`, { id: toastId, duration: 3000 });
        } catch (error) {
          console.error('Failed to delete student:', error);
          toast.error(`Failed to delete ${student.name}`, { id: toastId, duration: 3000 });
        }
      },
      {
        title: 'Delete User',
        confirmText: 'Delete',
        cancelText: 'Cancel',
        type: 'danger'
      }
    );
  };

  const handleRestoreStudent = async (student: Student) => {
    confirm(
      `Are you sure you want to restore ${student.name}? They will be moved back to active status.`,
      async () => {
        const toastId = toast.loading(`Restoring ${student.name}...`);
        try {
          await dispatch(restoreStudent(student.id));
          // Refresh the current tab data after restore
          dispatch(fetchStudents(filters));
          toast.success(`${student.name} has been restored successfully`, { id: toastId, duration: 3000 });
        } catch (error) {
          console.error('Failed to restore student:', error);
          toast.error(`Failed to restore ${student.name}`, { id: toastId, duration: 3000 });
        }
      },
      {
        title: 'Restore User',
        confirmText: 'Restore',
        cancelText: 'Cancel',
        type: 'success'
      }
    );
  };

  const handleDeactivateStudent = async (student: Student) => {
    confirm(
      `Are you sure you want to deactivate ${student.name}? They will be moved to the expired tab.`,
      async () => {
        const toastId = toast.loading(`Deactivating ${student.name}...`);
        try {
          await dispatch(updateStudentStatus({ id: student.id, isActive: false }));
          // Refresh the current tab data after deactivation
          dispatch(fetchStudents(filters));
          toast.success(`${student.name} has been deactivated successfully`, { id: toastId, duration: 3000 });
        } catch (error) {
          console.error('Failed to deactivate student:', error);
          toast.error(`Failed to deactivate ${student.name}`, { id: toastId, duration: 3000 });
        }
      },
      {
        title: 'Deactivate User',
        confirmText: 'Deactivate',
        cancelText: 'Cancel',
        type: 'warning'
      }
    );
  };

  const handleActivateStudent = async (student: Student) => {
    confirm(
      `Are you sure you want to activate ${student.name}? They will be moved to the active tab.`,
      async () => {
        const toastId = toast.loading(`Activating ${student.name}...`);
        try {
          await dispatch(updateStudentStatus({ id: student.id, isActive: true }));
          // Refresh the current tab data after activation
          dispatch(fetchStudents(filters));
          toast.success(`${student.name} has been activated successfully`, { id: toastId, duration: 3000 });
        } catch (error) {
          console.error('Failed to activate student:', error);
          toast.error(`Failed to activate ${student.name}`, { id: toastId, duration: 3000 });
        }
      },
      {
        title: 'Activate User',
        confirmText: 'Activate',
        cancelText: 'Cancel',
        type: 'success'
      }
    );
  };

  const handleHardDeleteStudent = async (student: Student) => {
    confirm(
      `Are you sure you want to PERMANENTLY DELETE ${student.name}? This action cannot be undone and will remove all data associated with this user.`,
      async () => {
        const toastId = toast.loading(`Permanently deleting ${student.name}...`);
        try {
          await dispatch(hardDeleteStudent(student.id));
          // Refresh the current tab data after hard delete
          dispatch(fetchStudents(filters));
          toast.success(`${student.name} has been permanently deleted`, { id: toastId, duration: 3000 });
        } catch (error) {
          console.error('Failed to hard delete student:', error);
          toast.error(`Failed to permanently delete ${student.name}`, { id: toastId, duration: 3000 });
        }
      },
      {
        title: 'Permanent Delete',
        confirmText: 'Delete Forever',
        cancelText: 'Cancel',
        type: 'danger'
      }
    );
  };

  // Modal handlers
  const openDetailsModal = (student: Student) => {
    setModalStudent(student);
    setShowDetailsModal(true);
  };

  const openRoleModal = (student: Student) => {
    setModalStudent(student);
    setShowRoleModal(true);
  };

  const openClassModal = (student: Student) => {
    setModalStudent(student);
    setShowClassModal(true);
  };

  const closeModals = () => {
    setShowDetailsModal(false);
    setShowRoleModal(false);
    setShowClassModal(false);
    setShowAddUserModal(false);
    setModalStudent(null);
  };

  const refreshStudents = () => {
    if (user?.id) {
      if (searchQuery.trim()) {
        dispatch(searchStudents(filters));
      } else {
        dispatch(fetchStudents(filters));
      }
    }
  };

  const getStatusBadge = (student: Student) => {
    // Handle both isDeleted and deleted properties
    const isDeleted = student.isDeleted || (student as any).deleted || false;
    
    if (isDeleted) {
      return <Badge variant="error">Deleted</Badge>;
    }
    
    // Handle AccountStatus object with isActive boolean
    if (student.accountStatus?.isActive === true) {
      return <Badge variant="success">Active</Badge>;
    } else if (student.accountStatus?.isActive === false) {
      return <Badge variant="warning">Inactive</Badge>;
    } else {
      return <Badge variant="info">Unknown</Badge>;
    }
  };

  const getRoleBadge = (student: Student) => {
    if (!student.roles || student.roles.length === 0) {
      return <Badge variant="default">No Role</Badge>;
    }

    return (
      <div className="flex flex-wrap gap-1">
        {student.roles.map((role, index) => {
          const roleName = typeof role === 'string' ? role : (role?.name || '');
          let variant: 'success' | 'info' | 'warning' | 'error' | 'default' = 'default';
          let displayName = roleName;

          if (roleName.includes('ROLE_STUDENT')) {
            variant = 'info';
            displayName = 'STUDENT';
          } else if (roleName.includes('ROLE_TEACHER')) {
            variant = 'success';
            displayName = 'TEACHER';
          } else if (roleName.includes('ROLE_PARENT')) {
            variant = 'warning';
            displayName = 'PARENT';
          } else if (roleName.includes('ROLE_MANAGER')) {
            variant = 'error';
            displayName = 'MANAGER';
          } else {
            displayName = roleName.replace('ROLE_', '');
          }

          return <Badge key={index} variant={variant}>{displayName}</Badge>;
        })}
      </div>
    );
  };

  const getTabCount = (tab: 'all' | 'active' | 'deleted' | 'expired') => {
    // First filter by role, then by status - this ensures counts reflect selected role
    const roleFilteredStudents = students.filter(worker => {
      // If no role filter selected, show all
      if (selectedRole === 'all') return true;
      
      if (!worker.roles || !Array.isArray(worker.roles)) {
        return false;
      }
      
      return worker.roles.some((role: any) => {
        const roleName = typeof role === 'string' ? role : (role?.name || '');
        
        switch (selectedRole) {
          case 'students':
            return roleName === 'ROLE_STUDENT' || roleName.includes('ROLE_STUDENT');
          case 'parents':
            return roleName === 'ROLE_PARENT' || roleName.includes('ROLE_PARENT');
          case 'teachers':
            return roleName === 'ROLE_TEACHER' || roleName.includes('ROLE_TEACHER');
          default:
            return true;
        }
      });
    });

    // Now filter by status within the role-filtered students
    switch (tab) {
      case 'active':
        return roleFilteredStudents.filter(s => {
          const isDeleted = s.isDeleted || (s as any).deleted || false;
          return !isDeleted && s.accountStatus?.isActive === true;
        }).length;
      case 'deleted':
        return roleFilteredStudents.filter(s => {
          const isDeleted = s.isDeleted || (s as any).deleted || false;
          return isDeleted === true;
        }).length;
      case 'expired':
        return roleFilteredStudents.filter(s => {
          const isDeleted = s.isDeleted || (s as any).deleted || false;
          return !isDeleted && s.accountStatus?.isActive === false;
        }).length;
      case 'all':
      default:
        return roleFilteredStudents.length;
    }
  };

  // Clear error when component unmounts
  useEffect(() => {
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  return (
    <div className="p-4">
      {/* Toast Notifications Container */}
      <Toaster
        position="top-right"
        reverseOrder={false}
        gutter={8}
        toastOptions={{
          // Default options for all toasts
          duration: 3000,
          style: {
            background: '#363636',
            color: '#fff',
            borderRadius: '8px',
            padding: '16px',
          },
          // Success toast styles
          success: {
            duration: 3000,
            style: {
              background: '#10b981',
            },
            iconTheme: {
              primary: '#fff',
              secondary: '#10b981',
            },
          },
          // Error toast styles
          error: {
            duration: 4000,
            style: {
              background: '#ef4444',
            },
            iconTheme: {
              primary: '#fff',
              secondary: '#ef4444',
            },
          },
          // Loading toast styles
          loading: {
            style: {
              background: '#3b82f6',
            },
          },
        }}
      />
      
      {/* Header Section - Exact match to Thymeleaf */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h1 className="text-1xl font-medium text-gray-900 mb-2">User Management</h1>
          <p className="text-sm text-gray-600">Manage all users in your school(Students, Teachers, And Parents)</p>
        </div>
        <Button 
          onClick={handleAddStudent}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add New User
        </Button>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex justify-between items-start">
            <div>
              <h4 className="text-sm font-semibold text-red-800">Error</h4>
              <p className="text-sm text-red-700 mt-1">{error}</p>
            </div>
            <button
              onClick={() => dispatch(clearError())}
              className="text-red-600 hover:text-red-800 text-xl"
            >
              ×
            </button>
          </div>
        </div>
      )}

      <Card className="shadow-lg">
        {/* Search and Filter Section - 50/50 Layout */}
        <div className="mb-4">
          <div className="flex items-center gap-4">
            {/* Search Input - 50% Space */}
            <div className="w-1/2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Search by name, email, username, or phone..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-12 py-3 text-gray-700 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {/* Clear Button inside search */}
                {searchQuery && (
                  <button
                    onClick={handleClearSearch}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 font-medium"
                  >
                    ×
                  </button>
                )}
              </div>
              <p className="text-xs text-gray-500 mt-1 ml-1">
                🔍 Search through all workers in your school
              </p>
            </div>

            {/* Role Filter - 50% Space */}
            <div className="w-1/2">
              <div className="flex items-center gap-2">
                <label htmlFor="roleFilter" className="text-sm font-medium text-gray-700 whitespace-nowrap">
                  Filter by Role:
                </label>
                <select
                  id="roleFilter"
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value as 'all' | 'students' | 'parents' | 'teachers')}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Roles</option>
                  <option value="students">Students Only</option>
                  <option value="parents">Parents Only</option>
                  <option value="teachers">Teachers Only</option>
                </select>
              </div>
              <p className="text-xs text-gray-500 mt-1 ml-1">
                🎭 Filter workers by their assigned roles
              </p>
            </div>
          </div>
        </div>

        {/* Filter Tabs - Exact match to Thymeleaf */}
        <div className="mb-4 border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => handleTabChange('all')}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'all'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Users className="w-4 h-4" />
              All Users ({getTabCount('all')})
            </button>
            <button
              onClick={() => handleTabChange('active')}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'active'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <CheckCircle className="w-4 h-4" />
              Active ({getTabCount('active')})
            </button>
            <button
              onClick={() => handleTabChange('deleted')}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'deleted'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <X className="w-4 h-4" />
              Deleted ({getTabCount('deleted')})
            </button>
            <button
              onClick={() => handleTabChange('expired')}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'expired'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Clock className="w-4 h-4" />
              Expired ({getTabCount('expired')})
            </button>
          </nav>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="ml-2 text-gray-600">Loading students...</span>
          </div>
        )}

        {/* Students Table - Exact match to Thymeleaf */}
        {!loading && (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    STUDENT
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    CONTACT
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    STATUS
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ROLES
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ACTIONS
                  </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
                {filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                      <Users className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                      <p className="text-lg font-medium">No {selectedRole === 'all' ? 'workers' : selectedRole} found</p>
                      <p className="text-sm">Try changing the filter or search term</p>
                    </td>
                  </tr>
                ) : (
                  filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50">
                      {/* STUDENT Column */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-4">
                          <div className="flex-shrink-0">
                            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                              <span className="text-lg font-medium text-blue-600">
                                {student.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                              </span>
                            </div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-900">{student.name}</div>
                            <div className="text-sm text-gray-500">@{student.username}</div>
                          </div>
                        </div>
                      </td>

                      {/* CONTACT Column */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{student.email}</div>
                        {student.phoNo && (
                          <div className="text-sm text-gray-500">{student.phoNo}</div>
                        )}
                      </td>

                      {/* STATUS Column */}
                  <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusBadge(student)}
                  </td>

                      {/* ROLES Column */}
                  <td className="px-6 py-4 whitespace-nowrap">
                        {getRoleBadge(student)}
                  </td>

                      {/* ACTIONS Column - Tab-specific operations */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex space-x-2">
                          {/* DELETED TAB - Only Restore and Hard Delete */}
                          {activeTab === 'deleted' && (
                            <>
                              {/* Restore Button - Only in deleted tab */}
                              <button
                                onClick={() => handleRestoreStudent(student)}
                                className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                              >
                                <RotateCcw className="w-3 h-3 mr-1" />
                                Restore
                              </button>

                              {/* Hard Delete Button - Only in deleted tab */}
                              <button
                                onClick={() => handleHardDeleteStudent(student)}
                                className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                              >
                                <HardDrive className="w-3 h-3 mr-1" />
                                Hard Delete
                              </button>
                            </>
                          )}

                          {/* EXPIRED TAB - Only Activate */}
                          {activeTab === 'expired' && (
                            <button
                              onClick={() => handleActivateStudent(student)}
                              className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                            >
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Activate
                            </button>
                          )}

                          {/* ACTIVE TAB - View, Class, Roles, Deactivate */}
                          {activeTab === 'active' && (
                            <>
                              {/* View Button */}
                              <button
                                onClick={() => openDetailsModal(student)}
                                className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                              >
                                <Eye className="w-3 h-3 mr-1" />
                                View
                              </button>

                              {/* Class Button - Only for Students */}
                              {isStudent(student) && (
                                <button
                                  onClick={() => openClassModal(student)}
                                  className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
                                >
                                  <BookOpen className="w-3 h-3 mr-1" />
                                  Class
                                </button>
                              )}

                              {/* Roles Button */}
                              <button
                                onClick={() => openRoleModal(student)}
                                className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                              >
                                <UserCog className="w-3 h-3 mr-1" />
                                Roles
                              </button>

                              {/* Deactivate Button */}
                              <button
                                onClick={() => handleDeactivateStudent(student)}
                                className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
                              >
                                <Pause className="w-3 h-3 mr-1" />
                                Deactivate
                              </button>
                            </>
                          )}

                          {/* ALL TAB - Class, Roles, Delete */}
                          {activeTab === 'all' && (
                            <>
                              {/* Class Button - Only for Students */}
                              {isStudent(student) && (
                                <button
                                  onClick={() => openClassModal(student)}
                                  className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
                                >
                                  <BookOpen className="w-3 h-3 mr-1" />
                                  Class
                                </button>
                              )}

                              {/* Roles Button */}
                              <button
                                onClick={() => openRoleModal(student)}
                                className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                              >
                                <UserCog className="w-3 h-3 mr-1" />
                                Roles
                              </button>

                              {/* Delete Button */}
                              <button
                                onClick={() => handleDeleteStudent(student)}
                                className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                              >
                                <Trash2 className="w-3 h-3 mr-1" />
                                Delete
                              </button>
                            </>
                          )}
                    </div>
                  </td>
                </tr>
                  ))
                )}
            </tbody>
          </table>
        </div>
        )}

        {/* Pagination */}
        {!loading && pagination.totalPages > 1 && (
          <div className="mt-6 flex items-center justify-between">
            <div className="text-sm text-gray-700">
              Showing {students.length} of {pagination.totalElements} students
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => handlePageChange(pagination.currentPage - 1)}
                disabled={pagination.currentPage === 0}
                className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <span className="px-3 py-2 text-sm font-medium text-gray-700">
                Page {pagination.currentPage + 1} of {pagination.totalPages}
              </span>
              <button
                onClick={() => handlePageChange(pagination.currentPage + 1)}
                disabled={pagination.currentPage >= pagination.totalPages - 1}
                className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </Card>

      {/* Modals */}
      {showDetailsModal && modalStudent && (
        <StudentDetailsModal
          show={showDetailsModal}
          onClose={closeModals}
          student={modalStudent}
        />
      )}

      {showRoleModal && modalStudent && (
        <RoleEditorModal
          show={showRoleModal}
          onClose={closeModals}
          user={modalStudent}
          userType="student"
          onSuccess={refreshStudents}
        />
      )}

      {showClassModal && modalStudent && (
        <ClassAssignmentModal
          show={showClassModal}
          onClose={closeModals}
          student={modalStudent}
          onSuccess={refreshStudents}
        />
      )}

      <AddUserModal
        isOpen={showAddUserModal}
        onClose={closeModals}
        onSubmit={handleCreateUser}
      />

      {/* Custom Confirmation Modal */}
      <ConfirmationModal />
    </div>
  );
};

export default StudentsManagement;