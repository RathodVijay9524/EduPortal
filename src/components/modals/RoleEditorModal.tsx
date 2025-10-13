import React, { useEffect, useState } from 'react';
import { X, Check, Loader2 } from 'lucide-react';
import api from '../../services/api';

interface Role {
  id: number;
  name: string;
}

interface RoleEditorModalProps {
  show: boolean;
  onClose: () => void;
  user: {
    id: number;
    name: string;
    username: string;
    email: string;
    phoNo?: string;
    about?: string;
    roles: Array<{ id: number; name: string; }> | string[];
  };
  userType: 'student' | 'teacher' | 'parent';
  onSuccess?: () => void;
}

const RoleEditorModal: React.FC<RoleEditorModalProps> = ({
  show,
  onClose,
  user,
  userType,
  onSuccess
}) => {
  const [availableRoles, setAvailableRoles] = useState<Role[]>([]);
  const [selectedRoles, setSelectedRoles] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (show) {
      fetchAvailableRoles();
      // Initialize selected roles based on current user roles
      const currentRoleNames = user.roles.map(role => 
        typeof role === 'string' ? role : role.name
      );
      setSelectedRoles(new Set(currentRoleNames));
    }
  }, [show, user.roles]);

  const fetchAvailableRoles = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/roles/active');
      const roles = response.data.data || response.data;
      
      // Filter roles based on logged-in user permissions
      const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
      const userRoles = currentUser.roles || [];
      
      let filteredRoles = roles;
      if (!userRoles.includes('ROLE_ADMIN')) {
        // School owner can only assign these roles
        filteredRoles = roles.filter((role: Role) => 
          ['ROLE_TEACHER', 'ROLE_STUDENT', 'ROLE_MANAGER', 'ROLE_PARENT'].includes(role.name)
        );
      }
      
      console.log('Available roles:', roles);
      console.log('Filtered roles for school owner:', filteredRoles);
      
      setAvailableRoles(filteredRoles);
    } catch (error) {
      console.error('Error fetching roles:', error);
      setError('Failed to fetch available roles');
    } finally {
      setLoading(false);
    }
  };

  const handleRoleToggle = (roleName: string) => {
    setSelectedRoles(prev => {
      const newSet = new Set(prev);
      if (newSet.has(roleName)) {
        newSet.delete(roleName);
      } else {
        newSet.add(roleName);
      }
      return newSet;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (selectedRoles.size === 0) {
      setError('Please select at least one role');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Use the worker update endpoint to update roles
      // This updates the worker's own roles, not the user's roles
      const requestBody = {
        name: user.name,
        username: user.username,
        email: user.email,
        phoNo: user.phoNo || '',
        about: user.about || 'Student',
        roles: Array.from(selectedRoles)  // Role names as strings
      };

      console.log('Updating roles with data:', requestBody);

      const response = await api.put(`/api/v1/workers/${user.id}`, requestBody);

      console.log('Role update response:', response.data);
      
      alert('✅ Roles updated successfully!');
      onSuccess?.();
      onClose();
    } catch (error: any) {
      console.error('Error updating roles:', error);
      const errorMessage = error.response?.data?.message || 'Failed to update roles';
      setError(errorMessage);
      alert(`❌ Failed to update roles: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Manage Roles</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-4">
            <p className="text-sm text-gray-600 mb-2">
              <strong>{user.name}</strong> ({user.email})
            </p>
            <p className="text-xs text-gray-500">
              Current roles: {Array.isArray(user.roles) && user.roles.length > 0 
                ? user.roles.map(role => typeof role === 'string' ? role : role.name).join(', ')
                : 'None'}
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">
              Select Roles
            </label>
            
            {loading && availableRoles.length === 0 ? (
              <div className="flex items-center justify-center py-4">
                <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
                <span className="ml-2 text-sm text-gray-600">Loading roles...</span>
              </div>
            ) : (
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {availableRoles.map((role) => (
                  <label
                    key={role.id}
                    className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedRoles.has(role.name)}
                      onChange={() => handleRoleToggle(role.name)}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">
                        {role.name.replace('ROLE_', '').replace('_', ' ')}
                      </p>
                      <p className="text-xs text-gray-500">
                        {role.name}
                      </p>
                    </div>
                    {selectedRoles.has(role.name) && (
                      <Check className="w-4 h-4 text-green-600" />
                    )}
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center justify-end space-x-3 mt-6 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || selectedRoles.size === 0}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin inline mr-2" />
                  Updating...
                </>
              ) : (
                'Save Roles'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RoleEditorModal;