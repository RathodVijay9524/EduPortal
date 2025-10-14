import React, { useState, useEffect } from 'react';
import { X, User, Shield, CheckCircle, AlertCircle } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import api from '../../services/api';
import useConfirmation from '../../hooks/useConfirmation';

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  roles: Array<{ id: number; name: string; }> | string[];
}

interface Role {
  id: number;
  name: string;
  isActive: boolean;
  isDeleted: boolean;
}

interface UserRoleEditorModalProps {
  show: boolean;
  onClose: () => void;
  user: User | null;
  onSuccess?: () => void;
}

const UserRoleEditorModal: React.FC<UserRoleEditorModalProps> = ({
  show,
  onClose,
  user,
  onSuccess
}) => {
  const [availableRoles, setAvailableRoles] = useState<Role[]>([]);
  const [selectedRoles, setSelectedRoles] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingRoles, setLoadingRoles] = useState(false);
  const { confirm, ConfirmationModal } = useConfirmation();

  // Load available roles on mount
  useEffect(() => {
    if (show) {
      loadAvailableRoles();
      if (user) {
        loadUserRoles();
      }
    }
  }, [show, user]);

  const loadAvailableRoles = async () => {
    try {
      setLoadingRoles(true);
      const response = await api.get('/api/roles/active');
      console.log('Available roles response:', response.data);
      setAvailableRoles(response.data.data || response.data || []);
    } catch (error) {
      console.error('Failed to load roles:', error);
      toast.error('Failed to load available roles');
    } finally {
      setLoadingRoles(false);
    }
  };

  const loadUserRoles = () => {
    if (!user || !user.roles) {
      setSelectedRoles([]);
      return;
    }

    console.log('User roles data:', user.roles);
    const userRoleIds: number[] = [];
    user.roles.forEach((role: any) => {
      if (typeof role === 'object' && role.id) {
        userRoleIds.push(role.id);
        console.log('Added role ID from object:', role.id);
      } else if (typeof role === 'string') {
        // Extract ID from string format like "Role(id=2, name=ROLE_ADMIN, ...)"
        const idMatch = role.match(/id=(\d+)/);
        if (idMatch) {
          userRoleIds.push(parseInt(idMatch[1]));
          console.log('Added role ID from string:', parseInt(idMatch[1]));
        }
      }
    });
    console.log('Final selected role IDs:', userRoleIds);
    setSelectedRoles(userRoleIds);
  };

  const handleRoleToggle = (roleId: number) => {
    setSelectedRoles(prev => 
      prev.includes(roleId) 
        ? prev.filter(id => id !== roleId)
        : [...prev, roleId]
    );
  };

  const handleSubmit = async () => {
    if (!user) return;

    confirm(
      `Are you sure you want to update roles for ${user.name}?`,
      async () => {
        setLoading(true);
        try {
          await performRoleUpdate();
        } catch (error) {
          console.error('Role update failed:', error);
        } finally {
          setLoading(false);
        }
      },
      {
        title: 'Update User Roles',
        confirmText: 'Update Roles',
        cancelText: 'Cancel',
        type: 'warning'
      }
    );
  };

  const performRoleUpdate = async () => {
    if (!user) return;

    try {
      console.log('Updating roles for user:', user.id, 'with roleIds:', selectedRoles);
      const response = await api.put('/api/roles/replace', {
        userId: user.id,
        roleIds: selectedRoles,
        action: 'REPLACE'
      });

      console.log('Role update response:', response.data);
      toast.success('Roles updated successfully ✅');
      
      // Delay closing to show toast
      setTimeout(() => {
        onSuccess?.();
        onClose();
      }, 1500);
    } catch (error: any) {
      console.error('Failed to assign roles', error);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to update roles';
      toast.error(`Failed to update roles: ${errorMessage}`);
    }
  };

  const getRoleDisplayName = (roleName: string) => {
    return roleName.replace('ROLE_', '').replace('_', ' ');
  };

  const getRoleColor = (roleName: string) => {
    if (roleName.includes('ADMIN')) return 'bg-red-100 text-red-800 border-red-200';
    if (roleName.includes('SUPER_USER')) return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    if (roleName.includes('MANAGER')) return 'bg-purple-100 text-purple-800 border-purple-200';
    if (roleName.includes('TEACHER')) return 'bg-blue-100 text-blue-800 border-blue-200';
    if (roleName.includes('STUDENT')) return 'bg-green-100 text-green-800 border-green-200';
    if (roleName.includes('PARENT')) return 'bg-indigo-100 text-indigo-800 border-indigo-200';
    if (roleName.includes('WORKER')) return 'bg-cyan-100 text-cyan-800 border-cyan-200';
    if (roleName.includes('NORMAL')) return 'bg-gray-100 text-gray-800 border-gray-200';
    return 'bg-gray-100 text-gray-800 border-gray-200';
  };

  if (!show || !user) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <User className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  Assign Roles to User
                </h2>
                <p className="text-sm text-gray-600">
                  {user.name} ({user.email})
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            {loadingRoles ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                <span className="ml-3 text-gray-600">Loading roles...</span>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <Shield className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-medium text-blue-800">
                      Select roles to assign to {user.name}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {availableRoles.map((role) => (
                    <div
                      key={role.id}
                      className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                        selectedRoles.includes(role.id)
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => handleRoleToggle(role.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
                            selectedRoles.includes(role.id)
                              ? 'border-blue-500 bg-blue-500'
                              : 'border-gray-300'
                          }`}>
                            {selectedRoles.includes(role.id) && (
                              <CheckCircle className="w-3 h-3 text-white" />
                            )}
                          </div>
                          <span className={`text-sm font-medium ${
                            selectedRoles.includes(role.id) ? 'text-blue-900' : 'text-gray-900'
                          }`}>
                            {getRoleDisplayName(role.name)}
                          </span>
                        </div>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full border ${
                          getRoleColor(role.name)
                        }`}>
                          {role.name}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {availableRoles.length === 0 && (
                  <div className="text-center py-8">
                    <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">No roles available</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end space-x-3 p-6 border-t border-gray-200">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={loading || loadingRoles}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
            >
              {loading && <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>}
              <span>{loading ? 'Updating...' : 'Update Roles'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Toast Notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
            fontSize: '14px',
            fontWeight: '500',
            padding: '12px 16px',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            zIndex: 10000
          },
          success: {
            duration: 3000,
            style: {
              background: '#10b981',
            }
          },
          error: {
            duration: 5000,
            style: {
              background: '#ef4444',
            }
          }
        }}
      />

      {/* Confirmation Modal */}
      <ConfirmationModal />
    </>
  );
};

export default UserRoleEditorModal;
