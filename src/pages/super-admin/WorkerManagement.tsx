import React, { useState, useEffect } from 'react';
import { Search, Eye, Trash2, Users, CheckCircle, X, Clock, BookOpen, UserCog, Pause, RotateCcw, HardDrive } from 'lucide-react';
import AddUserModal from '../../components/modals/AddUserModal';
import api from '../../services/api';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Badge from '../../components/common/Badge';
import toast, { Toaster } from 'react-hot-toast';
import useConfirmation from '../../hooks/useConfirmation';
import { useAppDispatch, useAppSelector } from '../../store';
import { selectUser } from '../../store/slices/authSlice';
import {
  fetchStudents,
  fetchWorkersBySchoolOwner,
  searchStudents,
  setFilters,
  clearError,
  deleteStudent,
  restoreStudent,
  hardDeleteStudent,
  updateStudentStatus,
} from '../../store/slices/studentsSlice';
import {
  fetchSchoolOwners,
  setSelectedSchoolOwner,
} from '../../store/slices/userSlice';
import type { Student } from '../../store/slices/studentsSlice';
import StudentDetailsModal from '../../components/modals/StudentDetailsModal';
import RoleEditorModal from '../../components/modals/RoleEditorModal';
import ClassAssignmentModal from '../../components/modals/ClassAssignmentModal';

const WorkerManagement: React.FC = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);
  const { confirm, ConfirmationModal } = useConfirmation();
  const { 
    students, 
    loading, 
    error, 
    pagination, 
    filters
  } = useAppSelector(state => state.students);
  
  const {
    schoolOwners,
    selectedSchoolOwner,
    loading: loadingSchoolOwners,
    error: userError
  } = useAppSelector(state => state.users);

  const [searchQuery, setSearchQuery] = useState('');
  const [schoolOwnerSearchQuery, setSchoolOwnerSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'deleted' | 'expired'>('all');
  const [selectedRole, setSelectedRole] = useState<'all' | 'students' | 'parents' | 'teachers'>('all');
  
  // Modal states
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [showClassModal, setShowClassModal] = useState(false);
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [modalStudent, setModalStudent] = useState<Student | null>(null);

  // No need for client-side filtering - backend handles search via keyword parameter
  const filteredSchoolOwners = schoolOwners;

  // Filter students by active tab (status) and selected role
  const filteredStudents = students.filter(worker => {
    // Check for both isDeleted and deleted properties for compatibility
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
      
      return matches;
    });
    
    return hasRole;
  });

  // Load school owners on component mount and when search changes
  useEffect(() => {
    if (user?.id) {
      // Use debouncing for search (500ms delay)
      const timeoutId = setTimeout(() => {
        dispatch(fetchSchoolOwners(schoolOwnerSearchQuery));
      }, 500);
      
      // Cleanup timeout on unmount or when dependencies change
      return () => clearTimeout(timeoutId);
    }
  }, [dispatch, user?.id, schoolOwnerSearchQuery]);

  // Load workers based on selected school owner
  useEffect(() => {
    if (user?.id && selectedSchoolOwner?.id) {
      if (searchQuery.trim()) {
        dispatch(searchStudents(filters));
      } else {
        dispatch(fetchWorkersBySchoolOwner({ 
          schoolOwnerId: selectedSchoolOwner.id, 
          filters 
        }));
      }
    }
  }, [dispatch, user?.id, selectedSchoolOwner?.id, filters]);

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
    setActiveTab(tab);
    setSearchQuery(''); // Clear search when changing tabs
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    dispatch(setFilters({ keyword: '', page: 0 }));
  };

  const handlePageChange = (page: number) => {
    dispatch(setFilters({ page }));
  };

  const handleSchoolOwnerChange = (schoolOwnerId: string) => {
    if (schoolOwnerId) {
      const owner = schoolOwners.find(so => so.id.toString() === schoolOwnerId);
      dispatch(setSelectedSchoolOwner(owner || null));
    } else {
      dispatch(setSelectedSchoolOwner(null));
    }
  };

  const handleCreateUser = async (userData: any) => {
    try {
      const response = await api.post('/api/v1/workers', userData);
      
      if (response.status === 200 || response.status === 201) {
        toast.success(`User ${userData.username} created successfully!`);
        
        // Refresh the workers list after a short delay
        setTimeout(() => {
          if (selectedSchoolOwner?.id) {
            dispatch(fetchWorkersBySchoolOwner({ 
              schoolOwnerId: selectedSchoolOwner.id, 
              filters 
            }));
          }
        }, 500);
      } else {
        throw new Error(response.data?.message || 'Failed to create user');
      }
    } catch (error: any) {
      console.error('Error creating user:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to create user';
      toast.error(`Failed to create user: ${errorMessage}`);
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
      `Are you sure you want to soft delete ${student.name}? This user can be restored later from the Deleted tab.`,
      async () => {
        try {
          await dispatch(deleteStudent(student.id));
          toast.success(`${student.name} has been moved to deleted`);
          // Refresh the data after soft delete
          setTimeout(() => {
            if (selectedSchoolOwner?.id) {
              dispatch(fetchWorkersBySchoolOwner({ 
                schoolOwnerId: selectedSchoolOwner.id, 
                filters 
              }));
            }
          }, 500);
        } catch (error) {
          console.error('Failed to delete student:', error);
          toast.error(`Failed to delete ${student.name}`);
        }
      },
      {
        title: 'Soft Delete User',
        confirmText: 'Delete',
        cancelText: 'Cancel',
        type: 'danger'
      }
    );
  };

  const handleRestoreStudent = async (student: Student) => {
    confirm(
      `Are you sure you want to restore ${student.name}? This will move the user back to active status.`,
      async () => {
        try {
          await dispatch(restoreStudent(student.id));
          toast.success(`${student.name} has been restored successfully`);
          // Refresh the current tab data after restore
          setTimeout(() => {
            if (selectedSchoolOwner?.id) {
              dispatch(fetchWorkersBySchoolOwner({ 
                schoolOwnerId: selectedSchoolOwner.id, 
                filters 
              }));
            }
          }, 500);
        } catch (error) {
          console.error('Failed to restore student:', error);
          toast.error(`Failed to restore ${student.name}`);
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
      `Are you sure you want to pause/deactivate ${student.name}? This will move the user to expired/inactive status.`,
      async () => {
        try {
          await dispatch(updateStudentStatus({ id: student.id, isActive: false }));
          toast.success(`${student.name} has been deactivated`);
          // Refresh the current tab data after deactivation
          setTimeout(() => {
            if (selectedSchoolOwner?.id) {
              dispatch(fetchWorkersBySchoolOwner({ 
                schoolOwnerId: selectedSchoolOwner.id, 
                filters 
              }));
            }
          }, 500);
        } catch (error) {
          console.error('Failed to deactivate student:', error);
          toast.error(`Failed to deactivate ${student.name}`);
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
      `Are you sure you want to activate ${student.name}? This will make the user active again.`,
      async () => {
        try {
          await dispatch(updateStudentStatus({ id: student.id, isActive: true }));
          toast.success(`${student.name} has been activated`);
          // Refresh the current tab data after activation
          setTimeout(() => {
            if (selectedSchoolOwner?.id) {
              dispatch(fetchWorkersBySchoolOwner({ 
                schoolOwnerId: selectedSchoolOwner.id, 
                filters 
              }));
            }
          }, 500);
        } catch (error) {
          console.error('Failed to activate student:', error);
          toast.error(`Failed to activate ${student.name}`);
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
      `⚠️ WARNING: Are you sure you want to PERMANENTLY DELETE ${student.name}? This action CANNOT be undone! All data associated with this user will be lost forever.`,
      async () => {
        try {
          await dispatch(hardDeleteStudent(student.id));
          toast.success(`${student.name} has been permanently deleted`);
          // Refresh the current tab data after hard delete
          setTimeout(() => {
            if (selectedSchoolOwner?.id) {
              dispatch(fetchWorkersBySchoolOwner({ 
                schoolOwnerId: selectedSchoolOwner.id, 
                filters 
              }));
            }
          }, 500);
        } catch (error) {
          console.error('Failed to hard delete student:', error);
          toast.error(`Failed to permanently delete ${student.name}`);
        }
      },
      {
        title: 'Permanent Delete - No Undo!',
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
    if (user?.id && selectedSchoolOwner?.id) {
      dispatch(fetchWorkersBySchoolOwner({ 
        schoolOwnerId: selectedSchoolOwner.id, 
        filters 
      }));
    }
  };

  const getStatusBadge = (student: Student) => {
    // Check for both isDeleted and deleted properties for compatibility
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
      {/* Header Section - Exact match to Thymeleaf */}
    

      {/* School Owner Selection for Super Admin */}
      <div className="mb-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center gap-4">
            <div className="w-1/3">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Search className="w-4 h-4 inline mr-1" />
                Search School Owner
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={schoolOwnerSearchQuery}
                  onChange={(e) => setSchoolOwnerSearchQuery(e.target.value)}
                  placeholder="Search by name, username, or email..."
                  className="w-full px-4 py-3 pl-10 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                {schoolOwnerSearchQuery && (
                  <button
                    onClick={() => setSchoolOwnerSearchQuery('')}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    title="Clear search"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
            <div className="w-1/3">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Users className="w-4 h-4 inline mr-1" />
                Select School Owner *
              </label>
              <select
                value={selectedSchoolOwner?.id?.toString() || ''}
                onChange={(e) => handleSchoolOwnerChange(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                disabled={loadingSchoolOwners}
              >
                <option value="">
                  {loadingSchoolOwners ? 'Loading school owners...' : 'Select a school owner'}
                </option>
                {filteredSchoolOwners.map((owner) => (
                  <option key={owner.id} value={owner.id.toString()}>
                    {owner.name} ({owner.email})
                  </option>
                ))}
              </select>
              {schoolOwnerSearchQuery && filteredSchoolOwners.length === 0 && (
                <p className="text-sm text-red-600 mt-1">No school owners found matching "{schoolOwnerSearchQuery}"</p>
              )}
              {schoolOwnerSearchQuery && filteredSchoolOwners.length > 0 && (
                <p className="text-sm text-green-600 mt-1">Found {filteredSchoolOwners.length} school owner(s)</p>
              )}
            </div>
            {selectedSchoolOwner && (
              <div className="flex-1">
               <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
                    {selectedSchoolOwner.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900 text-sm">
                      {selectedSchoolOwner.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {selectedSchoolOwner.email}
                    </p>
                  </div>
                </div>
              </div>
              </div>
            )}
          </div>
          {userError && (
            <p className="text-red-500 text-xs mt-2">{userError}</p>
          )}
        </div>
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

      {/* Only show worker management when school owner is selected */}
      {selectedSchoolOwner ? (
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
                              <button
                                onClick={() => handleRestoreStudent(student)}
                                className="group px-3 py-1.5 bg-green-50 hover:bg-green-100 text-green-700 hover:text-green-800 font-semibold text-xs rounded-lg transition-all duration-200 flex items-center gap-1 border border-green-200"
                              >
                                <RotateCcw className="w-3 h-3 group-hover:rotate-180 transition-transform duration-300" />
                                Restore
                              </button>
                              <button
                                onClick={() => handleHardDeleteStudent(student)}
                                className="group px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-700 hover:text-red-800 font-semibold text-xs rounded-lg transition-all duration-200 flex items-center gap-1 border border-red-200"
                              >
                                <HardDrive className="w-3 h-3 group-hover:animate-pulse" />
                                Permanent
                              </button>
                            </>
                          )}

                          {/* EXPIRED TAB - Only Activate */}
                          {activeTab === 'expired' && (
                            <button
                              onClick={() => handleActivateStudent(student)}
                              className="group px-3 py-1.5 bg-green-50 hover:bg-green-100 text-green-700 hover:text-green-800 font-semibold text-xs rounded-lg transition-all duration-200 flex items-center gap-1 border border-green-200"
                            >
                              <CheckCircle className="w-3 h-3 group-hover:scale-110 transition-transform" />
                              Activate
                            </button>
                          )}

                          {/* ACTIVE TAB - View, Class, Roles, Deactivate */}
                          {activeTab === 'active' && (
                            <>
                              <button
                                onClick={() => openDetailsModal(student)}
                                className="group px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 hover:text-indigo-800 font-semibold text-xs rounded-lg transition-all duration-200 flex items-center gap-1 border border-indigo-200"
                              >
                                <Eye className="w-3 h-3" />
                                View
                              </button>
                              
                              {isStudent(student) && (
                                <button
                                  onClick={() => openClassModal(student)}
                                  className="group px-3 py-1.5 bg-purple-50 hover:bg-purple-100 text-purple-700 hover:text-purple-800 font-semibold text-xs rounded-lg transition-all duration-200 flex items-center gap-1 border border-purple-200"
                                >
                                  <BookOpen className="w-3 h-3" />
                                  Class
                                </button>
                              )}
                              
                              <button
                                onClick={() => openRoleModal(student)}
                                className="group px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 hover:text-blue-800 font-semibold text-xs rounded-lg transition-all duration-200 flex items-center gap-1 border border-blue-200"
                              >
                                <UserCog className="w-3 h-3" />
                                Roles
                              </button>
                              
                              <button
                                onClick={() => handleDeactivateStudent(student)}
                                className="group px-3 py-1.5 bg-orange-50 hover:bg-orange-100 text-orange-700 hover:text-orange-800 font-semibold text-xs rounded-lg transition-all duration-200 flex items-center gap-1 border border-orange-200"
                              >
                                <Pause className="w-3 h-3" />
                                Pause
                              </button>
                            </>
                          )}

                          {/* ALL TAB - Class, Roles, Delete */}
                          {activeTab === 'all' && (
                            <>
                              {isStudent(student) && (
                                <button
                                  onClick={() => openClassModal(student)}
                                  className="group px-3 py-1.5 bg-purple-50 hover:bg-purple-100 text-purple-700 hover:text-purple-800 font-semibold text-xs rounded-lg transition-all duration-200 flex items-center gap-1 border border-purple-200"
                                >
                                  <BookOpen className="w-3 h-3" />
                                  Class
                                </button>
                              )}
                              
                              <button
                                onClick={() => openRoleModal(student)}
                                className="group px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 hover:text-blue-800 font-semibold text-xs rounded-lg transition-all duration-200 flex items-center gap-1 border border-blue-200"
                              >
                                <UserCog className="w-3 h-3" />
                                Roles
                              </button>
                              
                              <button
                                onClick={() => handleDeleteStudent(student)}
                                className="group px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-700 hover:text-red-800 font-semibold text-xs rounded-lg transition-all duration-200 flex items-center gap-1 border border-red-200"
                              >
                                <Trash2 className="w-3 h-3" />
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
      ) : (
        <Card className="shadow-lg">
          <div className="p-12 text-center">
            <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Select a School Owner
            </h3>
            <p className="text-gray-500">
              Please select a school owner from the dropdown above to view their users and employees.
            </p>
          </div>
        </Card>
      )}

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

      {/* Toast Notifications */}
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

      {/* Custom Confirmation Modal */}
      <ConfirmationModal />
    </div>
  );
};

export default WorkerManagement;