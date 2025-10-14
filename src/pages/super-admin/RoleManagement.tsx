import React, { useState, useEffect } from 'react';
import { Shield, Plus, Edit2, Trash2, Power, PowerOff, Search } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import useConfirmation from '../../hooks/useConfirmation';
import { useAppDispatch, useAppSelector } from '../../store';
import {
  fetchAllRoles,
  createRole,
  updateRole,
  deleteRole,
  activateRole,
  deactivateRole,
  searchRoles,
  clearError,
  type Role,
  type RoleRequest,
} from '../../store/slices/roleSlice';

const RoleManagement: React.FC = () => {
  const dispatch = useAppDispatch();
  const { confirm, ConfirmationModal } = useConfirmation();
  const { roles: allRoles, loading, error } = useAppSelector(state => state.roles);

  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [formData, setFormData] = useState<RoleRequest>({
    name: '',
    isActive: true,
  });

  // Filter out deleted roles from display
  const roles = allRoles.filter(role => !role.isDeleted);

  useEffect(() => {
    dispatch(fetchAllRoles());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    
    if (value.trim()) {
      dispatch(searchRoles(value));
    } else {
      dispatch(fetchAllRoles());
    }
  };

  const handleAddRole = () => {
    setFormData({ name: '', isActive: true });
    setShowAddModal(true);
  };

  const handleEditRole = (role: Role) => {
    setSelectedRole(role);
    setFormData({
      name: role.name,
      isActive: role.isActive,
    });
    setShowEditModal(true);
  };

  const handleSubmitAdd = async () => {
    if (!formData.name.trim()) {
      toast.error('Role name is required');
      return;
    }

    try {
      await dispatch(createRole(formData)).unwrap();
      toast.success('Role created successfully');
      setShowAddModal(false);
      dispatch(fetchAllRoles());
    } catch (error: any) {
      toast.error(error || 'Failed to create role');
    }
  };

  const handleSubmitEdit = async () => {
    if (!selectedRole || !formData.name.trim()) {
      toast.error('Role name is required');
      return;
    }

    try {
      await dispatch(updateRole({ id: selectedRole.id, data: formData })).unwrap();
      toast.success('Role updated successfully');
      setShowEditModal(false);
      dispatch(fetchAllRoles());
    } catch (error: any) {
      toast.error(error || 'Failed to update role');
    }
  };

  const handleDeleteRole = (role: Role) => {
    confirm(
      `Are you sure you want to delete the role "${role.name}"? This action cannot be undone.`,
      async () => {
        try {
          await dispatch(deleteRole(role.id)).unwrap();
          toast.success(`Role "${role.name}" deleted successfully`);
          setTimeout(() => {
            dispatch(fetchAllRoles());
          }, 500);
        } catch (error: any) {
          toast.error(error || `Failed to delete role "${role.name}"`);
        }
      },
      {
        title: 'Delete Role',
        confirmText: 'Delete',
        cancelText: 'Cancel',
        type: 'danger',
      }
    );
  };

  const handleActivateRole = (role: Role) => {
    confirm(
      `Are you sure you want to activate the role "${role.name}"?`,
      async () => {
        try {
          await dispatch(activateRole(role.id)).unwrap();
          toast.success(`Role "${role.name}" activated successfully`);
          setTimeout(() => {
            dispatch(fetchAllRoles());
          }, 500);
        } catch (error: any) {
          toast.error(error || `Failed to activate role "${role.name}"`);
        }
      },
      {
        title: 'Activate Role',
        confirmText: 'Activate',
        cancelText: 'Cancel',
        type: 'success',
      }
    );
  };

  const handleDeactivateRole = (role: Role) => {
    confirm(
      `Are you sure you want to deactivate the role "${role.name}"? Users with this role may lose access.`,
      async () => {
        try {
          await dispatch(deactivateRole(role.id)).unwrap();
          toast.success(`Role "${role.name}" deactivated successfully`);
          setTimeout(() => {
            dispatch(fetchAllRoles());
          }, 500);
        } catch (error: any) {
          toast.error(error || `Failed to deactivate role "${role.name}"`);
        }
      },
      {
        title: 'Deactivate Role',
        confirmText: 'Deactivate',
        cancelText: 'Cancel',
        type: 'warning',
      }
    );
  };

  const getRoleColor = (roleName: string) => {
    if (roleName.includes('ADMIN')) return 'bg-red-100 text-red-800 border-red-200';
    if (roleName.includes('SUPER')) return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    if (roleName.includes('MANAGER')) return 'bg-purple-100 text-purple-800 border-purple-200';
    if (roleName.includes('TEACHER')) return 'bg-blue-100 text-blue-800 border-blue-200';
    if (roleName.includes('STUDENT')) return 'bg-green-100 text-green-800 border-green-200';
    if (roleName.includes('PARENT')) return 'bg-indigo-100 text-indigo-800 border-indigo-200';
    if (roleName.includes('WORKER')) return 'bg-cyan-100 text-cyan-800 border-cyan-200';
    if (roleName.includes('NORMAL')) return 'bg-gray-100 text-gray-800 border-gray-200';
    return 'bg-gray-100 text-gray-800 border-gray-200';
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                <Shield className="w-8 h-8 text-blue-600" />
                Role Management
              </h1>
              <p className="text-gray-600 mt-2">Manage system roles and permissions</p>
            </div>
            <button
              onClick={handleAddRole}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
              Add Role
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search roles by name..."
              value={searchTerm}
              onChange={handleSearch}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="mt-4 text-sm text-gray-600">
            Total Roles: <span className="font-semibold">{roles.length}</span>
          </div>
        </div>

        {/* Roles List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : roles.length === 0 ? (
            <div className="text-center py-12">
              <Shield className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No roles found</p>
              <p className="text-gray-400 text-sm mt-2">
                {searchTerm ? 'Try a different search term' : 'Click "Add Role" to create your first role'}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Role Name
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Created On
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {roles.map((role) => (
                    <tr key={role.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <Shield className="w-5 h-5 text-gray-400" />
                          <div>
                            <div className="font-medium text-gray-900">{role.name}</div>
                            <div className={`inline-block mt-1 px-2 py-1 text-xs font-medium rounded-full border ${getRoleColor(role.name)}`}>
                              {role.name.replace('ROLE_', '')}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {role.isActive ? (
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                            Active
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                            <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
                            Inactive
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {role.createdOn ? new Date(role.createdOn).toLocaleDateString() : '-'}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleEditRole(role)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          {role.isActive ? (
                            <button
                              onClick={() => handleDeactivateRole(role)}
                              className="p-2 text-orange-600 hover:bg-orange-50 rounded-lg transition-colors"
                              title="Deactivate"
                            >
                              <PowerOff className="w-4 h-4" />
                            </button>
                          ) : (
                            <button
                              onClick={() => handleActivateRole(role)}
                              className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                              title="Activate"
                            >
                              <Power className="w-4 h-4" />
                            </button>
                          )}
                          <button
                            onClick={() => handleDeleteRole(role)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete"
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
        </div>

        {/* Add Role Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full">
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Add New Role</h2>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Role Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., ROLE_CUSTOM"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="isActive"
                    checked={formData.isActive}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="isActive" className="text-sm text-gray-700">
                    Active
                  </label>
                </div>
              </div>
              <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitAdd}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Create Role
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Edit Role Modal */}
        {showEditModal && selectedRole && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full">
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Edit Role</h2>
                <button
                  onClick={() => setShowEditModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Role Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="editIsActive"
                    checked={formData.isActive}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="editIsActive" className="text-sm text-gray-700">
                    Active
                  </label>
                </div>
              </div>
              <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
                <button
                  onClick={() => setShowEditModal(false)}
                  className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitEdit}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Update Role
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Toaster */}
        <Toaster
          position="top-center"
          reverseOrder={false}
          gutter={8}
          containerStyle={{
            zIndex: 10000,
          }}
          toastOptions={{
            duration: 4000,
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
              },
            },
            error: {
              duration: 5000,
              style: {
                background: '#ef4444',
                color: '#fff',
              },
            },
          }}
        />

        {/* Confirmation Modal */}
        <ConfirmationModal />
      </div>
    </div>
  );
};

export default RoleManagement;

