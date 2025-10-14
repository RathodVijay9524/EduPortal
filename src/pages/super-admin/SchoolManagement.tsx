import React, { useState, useEffect } from 'react';
import { Eye, Trash2, Users, CheckCircle, X, Clock, UserCog, Pause, RotateCcw, HardDrive } from 'lucide-react';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import toast, { Toaster } from 'react-hot-toast';
import useConfirmation from '../../hooks/useConfirmation';
import { useAppDispatch, useAppSelector } from '../../store';
import { selectUser } from '../../store/slices/authSlice';
import {
  fetchSchools,
  fetchAllUsersForCount,
  searchSchools,
  setFilters,
  setCurrentPage,
  setPageSize,
  clearError,
  deleteSchool,
  restoreSchool,
  hardDeleteSchool,
  updateSchoolStatus,
} from '../../store/slices/schoolSlice';
import type { School } from '../../store/slices/schoolSlice';
import SchoolDetailsModal from '../../components/modals/SchoolDetailsModal';
import UserRoleEditorModal from '../../components/modals/UserRoleEditorModal';

const SchoolManagement: React.FC = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);
  const { confirm, ConfirmationModal } = useConfirmation();
  const {
    schools, 
    allUsers,
    loading,
    error,
    pagination, 
    filters
  } = useAppSelector(state => state.schools);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'deleted' | 'expired'>('all');
  
  // Modal states
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [modalSchool, setModalSchool] = useState<School | null>(null);

  // Fetch all users for counting on component mount
  useEffect(() => {
    if (user?.id) {
      dispatch(fetchAllUsersForCount());
    }
  }, [dispatch, user?.id]);

  // Load schools on component mount and when filters change
  useEffect(() => {
    if (user?.id) {
      // Set filters based on active tab
      const tabFilters: any = {
        keyword: searchTerm || undefined,
        page: 0
      };

      switch (activeTab) {
        case 'active':
          tabFilters.isDeleted = false;
          tabFilters.isActive = true;
        break;
        case 'deleted':
          tabFilters.isDeleted = true;
        break;
        case 'expired':
          tabFilters.isDeleted = false;
          tabFilters.isActive = false;
        break;
      default:
          // All users - no status filter
        break;
      }

      dispatch(setFilters(tabFilters));
      
      if (searchTerm.trim()) {
        dispatch(searchSchools({ ...filters, ...tabFilters }));
      } else {
        dispatch(fetchSchools({ ...filters, ...tabFilters }));
      }
    }
  }, [dispatch, user?.id, activeTab, searchTerm]);

  // Handle search with debounce
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      // Search is handled in the main useEffect above
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  const handleTabChange = (tab: 'all' | 'active' | 'deleted' | 'expired') => {
    setActiveTab(tab);
    setSearchTerm(''); // Clear search when changing tabs
  };

  const handleRoleChange = (role: string) => {
    setSelectedRole(role);
  };


  const handlePageChange = (page: number) => {
    dispatch(setCurrentPage(page));
    dispatch(fetchSchools({ ...filters, page: page - 1 }));
  };

  const handlePageSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newSize = parseInt(e.target.value, 10);
    dispatch(setPageSize(newSize));
    dispatch(setCurrentPage(1));
    dispatch(fetchSchools({ ...filters, size: newSize, page: 0 }));
  };

  const handleDeleteSchool = async (school: School) => {
    confirm(
      `Are you sure you want to soft delete ${school.name}? This school owner can be restored later from the Deleted tab.`,
      async () => {
        try {
          await dispatch(deleteSchool(school.id)).unwrap();
          toast.success(`${school.name} has been moved to deleted`);
          
          // Refresh the data after soft delete
          setTimeout(() => {
            refreshSchools();
          }, 500);
        } catch (error: any) {
          console.error('Failed to delete school:', error);
          toast.error(error || `Failed to delete ${school.name}`);
        }
      },
      {
        title: 'Soft Delete School Owner',
        confirmText: 'Delete',
        cancelText: 'Cancel',
        type: 'danger'
      }
    );
  };

  const handleRestoreSchool = async (school: School) => {
    confirm(
      `Are you sure you want to restore ${school.name}? This will move the school owner back to active status.`,
      async () => {
        try {
          await dispatch(restoreSchool(school.id)).unwrap();
          toast.success(`${school.name} has been restored successfully`);
          
          // Refresh the data after restore
          setTimeout(() => {
            refreshSchools();
          }, 500);
        } catch (error: any) {
          console.error('Failed to restore school:', error);
          toast.error(error || `Failed to restore ${school.name}`);
        }
      },
      {
        title: 'Restore School Owner',
        confirmText: 'Restore',
        cancelText: 'Cancel',
        type: 'success'
      }
    );
  };

  const handleDeactivateSchool = async (school: School) => {
    confirm(
      `Are you sure you want to pause/deactivate ${school.name}? This will move the school owner to expired/inactive status.`,
      async () => {
        try {
          await dispatch(updateSchoolStatus({ id: school.id, isActive: false })).unwrap();
          toast.success(`${school.name} has been deactivated`);
          
          // Refresh the data after deactivation
          setTimeout(() => {
            refreshSchools();
          }, 500);
        } catch (error: any) {
          console.error('Failed to deactivate school:', error);
          toast.error(error || `Failed to deactivate ${school.name}`);
        }
      },
      {
        title: 'Deactivate School Owner',
        confirmText: 'Deactivate',
        cancelText: 'Cancel',
        type: 'warning'
      }
    );
  };

  const handleActivateSchool = async (school: School) => {
    confirm(
      `Are you sure you want to activate ${school.name}? This will make the school owner active again.`,
      async () => {
        try {
          await dispatch(updateSchoolStatus({ id: school.id, isActive: true })).unwrap();
          toast.success(`${school.name} has been activated`);
          
          // Refresh the data after activation
          setTimeout(() => {
            refreshSchools();
          }, 500);
        } catch (error: any) {
          console.error('Failed to activate school:', error);
          toast.error(error || `Failed to activate ${school.name}`);
        }
      },
      {
        title: 'Activate School Owner',
        confirmText: 'Activate',
        cancelText: 'Cancel',
        type: 'success'
      }
    );
  };

  const handleHardDeleteSchool = async (school: School) => {
    // Check if user is already soft deleted
    const isDeleted = school.isDeleted || (school as any).deleted || false;
    
    if (!isDeleted) {
      toast.error(`Cannot permanently delete ${school.name}. Please soft delete first from the 'All Users' or 'Active' tab.`);
      return;
    }

    confirm(
      `⚠️ WARNING: Are you sure you want to PERMANENTLY DELETE ${school.name}? This action CANNOT be undone! All data associated with this school owner will be lost forever.`,
      async () => {
        try {
          await dispatch(hardDeleteSchool(school.id)).unwrap();
          toast.success(`${school.name} has been permanently deleted`);
          
          // Refresh the data after hard delete
          setTimeout(() => {
            refreshSchools();
          }, 500);
        } catch (error: any) {
          console.error('Failed to hard delete school:', error);
          
          // Handle the error message properly
          let errorMsg = `Failed to permanently delete ${school.name}`;
          if (typeof error === 'string') {
            errorMsg = error;
          } else if (error?.errorMessage) {
            errorMsg = error.errorMessage;
          } else if (error?.message) {
            errorMsg = error.message;
          }
          
          // Check if it's a data integrity violation
          if (errorMsg.includes('Data integrity violation') || errorMsg.includes('integrity')) {
            toast.error(
              `Cannot permanently delete ${school.name}. This user has related data (workers, classes, etc.). Please delete all associated data first or contact administrator.`,
              { duration: 6000 }
            );
          } else {
            toast.error(`Permanent delete failed: ${errorMsg}`, { duration: 5000 });
          }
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
  const openDetailsModal = (school: School) => {
    setModalSchool(school);
    setShowDetailsModal(true);
  };

  const openRoleModal = (school: School) => {
    setModalSchool(school);
    setShowRoleModal(true);
  };

  const closeModals = () => {
    setShowDetailsModal(false);
    setShowRoleModal(false);
    setModalSchool(null);
  };

  const refreshSchools = () => {
    if (user?.id) {
      const tabFilters: any = { keyword: searchTerm || undefined };
      
      switch (activeTab) {
        case 'active':
          tabFilters.isDeleted = false;
          tabFilters.isActive = true;
          break;
        case 'deleted':
          tabFilters.isDeleted = true;
          break;
        case 'expired':
          tabFilters.isDeleted = false;
          tabFilters.isActive = false;
          break;
      }
      
      // Refresh both paginated data and all users for counting
      dispatch(fetchAllUsersForCount());
      dispatch(fetchSchools({ ...filters, ...tabFilters }));
    }
  };

  const getStatusBadge = (school: School) => {
    // Check for both isDeleted and deleted properties for compatibility
    const isDeleted = school.isDeleted || (school as any).deleted || false;
    
    if (isDeleted) {
      return <Badge variant="error">Deleted</Badge>;
    }
    
    // Handle AccountStatus object with isActive boolean
    if (school.accountStatus?.isActive === true) {
      return <Badge variant="success">Active</Badge>;
    } else if (school.accountStatus?.isActive === false) {
      return <Badge variant="warning">Inactive</Badge>;
    } else {
      return <Badge variant="info">Unknown</Badge>;
    }
  };

  const getRoleBadge = (school: School) => {
    if (!school.roles || school.roles.length === 0) {
      return <Badge variant="default">No Role</Badge>;
    }

    return (
      <div className="flex flex-wrap gap-1">
        {school.roles.map((role, index) => {
          let roleName = '';
          if (typeof role === 'string') {
            const nameMatch = role.match(/name=([^,)]+)/);
            roleName = nameMatch ? nameMatch[1] : role;
          } else if (role && typeof role === 'object') {
            roleName = role.name || '';
          }
          
          const displayName = roleName.replace('ROLE_', '');
          const variant = roleName.includes('SUPER_USER') ? 'error' : 'default';

          return <Badge key={index} variant={variant}>{displayName}</Badge>;
        })}
      </div>
    );
  };

  const getTabCount = (tab: 'all' | 'active' | 'deleted' | 'expired') => {
    // Use allUsers for accurate counting (not paginated data)
    let roleFilteredSchools = allUsers;
    if (selectedRole !== 'all') {
      roleFilteredSchools = allUsers.filter((school: School) => {
        if (!school.roles || !Array.isArray(school.roles)) {
          return false;
        }

        return school.roles.some((role: any) => {
          let roleName = '';
          if (typeof role === 'string') {
            const nameMatch = role.match(/name=([^,)]+)/);
            roleName = nameMatch ? nameMatch[1] : role;
          } else if (role && typeof role === 'object') {
            roleName = role.name || role.roleName || '';
          }

          return roleName === selectedRole;
        });
      });
    }
    
    // Then filter by tab status
    return roleFilteredSchools.filter((school: School) => {
      const isDeleted = school.isDeleted || (school as any).deleted || false;
      const isActive = school.accountStatus?.isActive ?? school.isActive ?? school.active ?? true;
      
      switch (tab) {
        case 'active':
          return !isDeleted && isActive;
        case 'deleted':
          return isDeleted;
        case 'expired':
          return !isDeleted && !isActive;
        case 'all':
        default:
          return true;
      }
    }).length;
  };

  // Get role-filtered schools only (for total count display)
  const getRoleFilteredSchools = () => {
    if (selectedRole === 'all') {
      return allUsers;
    }

    return allUsers.filter((school: School) => {
      if (!school.roles || !Array.isArray(school.roles)) {
        return false;
      }

      return school.roles.some((role: any) => {
        let roleName = '';
        if (typeof role === 'string') {
          const nameMatch = role.match(/name=([^,)]+)/);
          roleName = nameMatch ? nameMatch[1] : role;
        } else if (role && typeof role === 'object') {
          roleName = role.name || role.roleName || '';
        }

        return roleName === selectedRole;
      });
    });
  };

  // Filter schools by selected role and active tab
  const getFilteredSchools = () => {
    let filteredSchools = schools;
    
    // First filter by role
    if (selectedRole !== 'all') {
      filteredSchools = schools.filter((school: School) => {
        if (!school.roles || !Array.isArray(school.roles)) {
          return false;
        }

        return school.roles.some((role: any) => {
          let roleName = '';
          if (typeof role === 'string') {
            const nameMatch = role.match(/name=([^,)]+)/);
            roleName = nameMatch ? nameMatch[1] : role;
          } else if (role && typeof role === 'object') {
            roleName = role.name || role.roleName || '';
          }

          // Exact match for specific roles
          return roleName === selectedRole;
        });
      });
    }
    
    // Then filter by active tab
    return filteredSchools.filter((school: School) => {
      const isDeleted = school.isDeleted || (school as any).deleted || false;
      const isActive = school.accountStatus?.isActive ?? school.isActive ?? school.active ?? true;
      
      switch (activeTab) {
        case 'active':
          return !isDeleted && isActive;
        case 'deleted':
          return isDeleted;
        case 'expired':
          return !isDeleted && !isActive;
        case 'all':
        default:
          return true;
      }
    });
  };

  // Get all unique roles from schools
  const getAllRoles = () => {
    const roleSet = new Set<string>();
    
    // Add specific roles that should always be available
    const predefinedRoles = [
      'ROLE_ADMIN',
      'ROLE_WORKER', 
      'ROLE_TEACHER',
      'ROLE_STUDENT',
      'ROLE_MANAGER',
      'ROLE_PARENT',
      'ROLE_SUPER_USER',
      'ROLE_NORMAL'
    ];
    
    predefinedRoles.forEach(role => roleSet.add(role));
    
    // Add roles from actual data
    allUsers.forEach((school: School) => {
      if (school.roles && Array.isArray(school.roles)) {
        school.roles.forEach((role: any) => {
          let roleName = '';
          if (typeof role === 'string') {
            const nameMatch = role.match(/name=([^,)]+)/);
            roleName = nameMatch ? nameMatch[1] : role;
          } else if (role && typeof role === 'object') {
            roleName = role.name || role.roleName || '';
          }
          
          if (roleName) {
            roleSet.add(roleName);
          }
        });
      }
    });

    return Array.from(roleSet).sort();
  };

  // Clear error when component unmounts
  useEffect(() => {
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  return (
    <div className="p-4">
      {/* Header Section */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
        <p className="text-gray-600 text-sm mt-1">Manage all users with role-based filtering</p>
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

        {/* Controls */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">🔍</span>
              <input
                type="text"
                placeholder="Search by name, email, or username..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

          {/* Role Filter */}
          <div className="relative">
            <select
              value={selectedRole}
              onChange={(e) => handleRoleChange(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Roles</option>
              {getAllRoles().map((role) => (
                <option key={role} value={role}>
                  {role.replace('ROLE_', '').replace('_', ' ')}
                </option>
              ))}
            </select>
            </div>

            <div className="flex gap-4 items-center">
              {/* Page Size Selector */}
              <select
              value={pagination.pageSize}
                onChange={handlePageSizeChange}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {[3, 5, 10, 15, 20, 25].map(size => (
                  <option key={size} value={size}>{size} per page</option>
                ))}
              </select>

              {/* Stats */}
              <div className="text-sm text-gray-600 bg-gray-100 px-3 py-2 rounded-lg">
              <span className="font-medium text-gray-900">{getRoleFilteredSchools().length}</span> total users
            </div>
          </div>
        </div>
      </div>

      <Card className="shadow-lg">

        {/* Filter Tabs */}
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
            <span className="ml-2 text-gray-600">Loading schools...</span>
          </div>
        )}

        {/* Schools Table */}
        {!loading && (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Roles
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                {getFilteredSchools().length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                      <Users className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                      <p className="text-lg font-medium">No users found</p>
                      <p className="text-sm">Try changing the filter or search term</p>
                    </td>
                  </tr>
                ) : (
                  getFilteredSchools().map((school) => (
                <tr key={school.id} className="hover:bg-gray-50">
                      {/* USER Column */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-4">
                          <div className="flex-shrink-0">
                            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                              <span className="text-lg font-medium text-blue-600">
                                {school.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                              </span>
                            </div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-900">{school.name}</div>
                            <div className="text-sm text-gray-500">@{school.username}</div>
                          </div>
                        </div>
                      </td>

                      {/* CONTACT Column */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{school.email}</div>
                        {school.phoNo && (
                          <div className="text-sm text-gray-500">{school.phoNo}</div>
                        )}
                      </td>

                      {/* STATUS Column */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusBadge(school)}
                      </td>

                      {/* ROLES Column */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getRoleBadge(school)}
                      </td>

                      {/* ACTIONS Column - Tab-specific operations */}
                  <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex space-x-2">
                          {/* DELETED TAB - Only Restore and Hard Delete */}
                          {activeTab === 'deleted' && (
                            <>
                              <button
                                onClick={() => handleRestoreSchool(school)}
                                className="group px-3 py-1.5 bg-green-50 hover:bg-green-100 text-green-700 hover:text-green-800 font-semibold text-xs rounded-lg transition-all duration-200 flex items-center gap-1 border border-green-200"
                              >
                                <RotateCcw className="w-3 h-3 group-hover:rotate-180 transition-transform duration-300" />
                                Restore
                              </button>
                              <button
                                onClick={() => handleHardDeleteSchool(school)}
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
                              onClick={() => handleActivateSchool(school)}
                              className="group px-3 py-1.5 bg-green-50 hover:bg-green-100 text-green-700 hover:text-green-800 font-semibold text-xs rounded-lg transition-all duration-200 flex items-center gap-1 border border-green-200"
                            >
                              <CheckCircle className="w-3 h-3 group-hover:scale-110 transition-transform" />
                              Activate
                            </button>
                          )}

                          {/* ACTIVE TAB - View, Roles, Deactivate */}
                          {activeTab === 'active' && (
                            <>
                              <button
                                onClick={() => openDetailsModal(school)}
                                className="group px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 hover:text-indigo-800 font-semibold text-xs rounded-lg transition-all duration-200 flex items-center gap-1 border border-indigo-200"
                              >
                                <Eye className="w-3 h-3" />
                                View
                              </button>
                              
                              <button
                                onClick={() => openRoleModal(school)}
                                className="group px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 hover:text-blue-800 font-semibold text-xs rounded-lg transition-all duration-200 flex items-center gap-1 border border-blue-200"
                              >
                                <UserCog className="w-3 h-3" />
                                Roles
                              </button>
                              
                              <button
                                onClick={() => handleDeactivateSchool(school)}
                                className="group px-3 py-1.5 bg-orange-50 hover:bg-orange-100 text-orange-700 hover:text-orange-800 font-semibold text-xs rounded-lg transition-all duration-200 flex items-center gap-1 border border-orange-200"
                              >
                                <Pause className="w-3 h-3" />
                                Pause
                              </button>
                            </>
                          )}

                          {/* ALL TAB - View, Roles, Delete */}
                          {activeTab === 'all' && (
                            <>
                              <button
                                onClick={() => openDetailsModal(school)}
                                className="group px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 hover:text-indigo-800 font-semibold text-xs rounded-lg transition-all duration-200 flex items-center gap-1 border border-indigo-200"
                              >
                                <Eye className="w-3 h-3" />
                                View
                              </button>
                              
                              <button
                                onClick={() => openRoleModal(school)}
                                className="group px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 hover:text-blue-800 font-semibold text-xs rounded-lg transition-all duration-200 flex items-center gap-1 border border-blue-200"
                              >
                                <UserCog className="w-3 h-3" />
                                Roles
                              </button>
                              
                              <button
                                onClick={() => handleDeleteSchool(school)}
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
        {!loading && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 px-6 py-4 mt-6">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-700">
                Showing page <span className="font-medium">{pagination.currentPage + 1}</span> of{' '}
                <span className="font-medium">{pagination.totalPages}</span>
            </div>
            <div className="flex items-center space-x-2">
              <button
                  onClick={() => handlePageChange(pagination.currentPage)}
                  disabled={pagination.currentPage <= 0}
                className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="mr-1">←</span>
                Previous
              </button>
              <button
                  onClick={() => handlePageChange(pagination.currentPage + 2)}
                  disabled={pagination.currentPage >= pagination.totalPages - 1}
                className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
                <span className="ml-1">→</span>
              </button>
            </div>
          </div>
        </div>
        )}
      </Card>

      {/* Modals */}
      {showDetailsModal && modalSchool && (
        <SchoolDetailsModal
          show={showDetailsModal}
          onClose={closeModals}
          school={modalSchool}
        />
      )}

      {showRoleModal && modalSchool && (
        <UserRoleEditorModal
          show={showRoleModal}
          onClose={closeModals}
          user={modalSchool}
          onSuccess={refreshSchools}
        />
      )}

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

export default SchoolManagement;
