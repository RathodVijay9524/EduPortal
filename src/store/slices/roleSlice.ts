import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import api from '../../services/api';

// Types
export interface Role {
  id: number;
  name: string;
  isActive: boolean;
  isDeleted: boolean;
  createdOn?: string;
  updatedOn?: string;
}

export interface RoleRequest {
  name: string;
  isActive?: boolean;
}

export interface RoleState {
  roles: Role[];
  activeRoles: Role[];
  selectedRole: Role | null;
  loading: boolean;
  error: string | null;
}

const initialState: RoleState = {
  roles: [],
  activeRoles: [],
  selectedRole: null,
  loading: false,
  error: null,
};

// Async Thunks

// Helper function to normalize role data from backend
const normalizeRole = (role: any): Role => {
  return {
    ...role,
    isActive: role.isActive !== undefined ? role.isActive : role.active,
    isDeleted: role.isDeleted !== undefined ? role.isDeleted : role.deleted,
  };
};

// Fetch all roles
export const fetchAllRoles = createAsyncThunk(
  'roles/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/api/roles');
      const roles = response.data.data || response.data;
      // Normalize role data to use consistent property names
      return Array.isArray(roles) ? roles.map(normalizeRole) : [];
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch roles');
    }
  }
);

// Fetch active roles
export const fetchActiveRoles = createAsyncThunk(
  'roles/fetchActive',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/api/roles/active');
      const roles = response.data.data || response.data;
      return Array.isArray(roles) ? roles.map(normalizeRole) : [];
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch active roles');
    }
  }
);

// Get role by ID
export const fetchRoleById = createAsyncThunk(
  'roles/fetchById',
  async (id: number, { rejectWithValue }) => {
    try {
      const response = await api.get(`/api/roles/${id}`);
      const role = response.data.data || response.data;
      return normalizeRole(role);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch role');
    }
  }
);

// Create role
export const createRole = createAsyncThunk(
  'roles/create',
  async (roleData: RoleRequest, { rejectWithValue }) => {
    try {
      const response = await api.post('/api/roles', roleData);
      const role = response.data.data || response.data;
      return normalizeRole(role);
    } catch (error: any) {
      const errorMsg = error.response?.data?.errorMessage || error.response?.data?.message || error.message || 'Failed to create role';
      return rejectWithValue(errorMsg);
    }
  }
);

// Update role
export const updateRole = createAsyncThunk(
  'roles/update',
  async ({ id, data }: { id: number; data: RoleRequest }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/api/roles/${id}`, data);
      const role = response.data.data || response.data;
      return normalizeRole(role);
    } catch (error: any) {
      const errorMsg = error.response?.data?.errorMessage || error.response?.data?.message || error.message || 'Failed to update role';
      return rejectWithValue(errorMsg);
    }
  }
);

// Delete role
export const deleteRole = createAsyncThunk(
  'roles/delete',
  async (id: number, { rejectWithValue }) => {
    try {
      const response = await api.delete(`/api/roles/${id}`);
      
      // Check if the response indicates success
      if (response.status === 200 || response.data?.status === 'success' || response.data?.message === 'success') {
        return id;
      } else {
        return rejectWithValue('Unexpected response from server');
      }
    } catch (error: any) {
      const errorMsg = error.response?.data?.errorMessage || error.response?.data?.message || error.message || 'Failed to delete role';
      return rejectWithValue(errorMsg);
    }
  }
);

// Activate role
export const activateRole = createAsyncThunk(
  'roles/activate',
  async (id: number, { rejectWithValue }) => {
    try {
      await api.patch(`/api/roles/${id}/activate`);
      return id;
    } catch (error: any) {
      const errorMsg = error.response?.data?.errorMessage || error.response?.data?.message || error.message || 'Failed to activate role';
      return rejectWithValue(errorMsg);
    }
  }
);

// Deactivate role
export const deactivateRole = createAsyncThunk(
  'roles/deactivate',
  async (id: number, { rejectWithValue }) => {
    try {
      await api.patch(`/api/roles/${id}/deactivate`);
      return id;
    } catch (error: any) {
      const errorMsg = error.response?.data?.errorMessage || error.response?.data?.message || error.message || 'Failed to deactivate role';
      return rejectWithValue(errorMsg);
    }
  }
);

// Search roles by name
export const searchRoles = createAsyncThunk(
  'roles/search',
  async (roleName: string, { rejectWithValue }) => {
    try {
      const response = await api.get('/api/roles/search', {
        params: { roleName }
      });
      const roles = response.data.data || response.data;
      return Array.isArray(roles) ? roles.map(normalizeRole) : [];
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to search roles');
    }
  }
);

const roleSlice = createSlice({
  name: 'roles',
  initialState,
  reducers: {
    setSelectedRole: (state, action: PayloadAction<Role | null>) => {
      state.selectedRole = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    clearRoles: (state) => {
      state.roles = [];
      state.activeRoles = [];
      state.selectedRole = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all roles
      .addCase(fetchAllRoles.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllRoles.fulfilled, (state, action) => {
        state.loading = false;
        state.roles = action.payload;
        state.error = null;
      })
      .addCase(fetchAllRoles.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Fetch active roles
      .addCase(fetchActiveRoles.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchActiveRoles.fulfilled, (state, action) => {
        state.loading = false;
        state.activeRoles = action.payload;
        state.error = null;
      })
      .addCase(fetchActiveRoles.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Fetch role by ID
      .addCase(fetchRoleById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRoleById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedRole = action.payload;
        state.error = null;
      })
      .addCase(fetchRoleById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Create role
      .addCase(createRole.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createRole.fulfilled, (state, action) => {
        state.loading = false;
        state.roles.push(action.payload);
        if (action.payload.isActive) {
          state.activeRoles.push(action.payload);
        }
        state.error = null;
      })
      .addCase(createRole.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Update role
      .addCase(updateRole.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateRole.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.roles.findIndex(r => r.id === action.payload.id);
        if (index !== -1) {
          state.roles[index] = action.payload;
        }
        const activeIndex = state.activeRoles.findIndex(r => r.id === action.payload.id);
        if (action.payload.isActive) {
          if (activeIndex === -1) {
            state.activeRoles.push(action.payload);
          } else {
            state.activeRoles[activeIndex] = action.payload;
          }
        } else if (activeIndex !== -1) {
          state.activeRoles.splice(activeIndex, 1);
        }
        state.error = null;
      })
      .addCase(updateRole.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Delete role (soft delete - marks as deleted)
      .addCase(deleteRole.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteRole.fulfilled, (state, action) => {
        state.loading = false;
        const role = state.roles.find(r => r.id === action.payload);
        if (role) {
          // Mark as deleted instead of removing from array
          role.isDeleted = true;
        }
        state.activeRoles = state.activeRoles.filter(r => r.id !== action.payload);
        state.error = null;
      })
      .addCase(deleteRole.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Activate role
      .addCase(activateRole.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(activateRole.fulfilled, (state, action) => {
        state.loading = false;
        const role = state.roles.find(r => r.id === action.payload);
        if (role) {
          role.isActive = true;
          if (!state.activeRoles.find(r => r.id === action.payload)) {
            state.activeRoles.push(role);
          }
        }
        state.error = null;
      })
      .addCase(activateRole.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Deactivate role
      .addCase(deactivateRole.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deactivateRole.fulfilled, (state, action) => {
        state.loading = false;
        const role = state.roles.find(r => r.id === action.payload);
        if (role) {
          role.isActive = false;
        }
        state.activeRoles = state.activeRoles.filter(r => r.id !== action.payload);
        state.error = null;
      })
      .addCase(deactivateRole.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Search roles
      .addCase(searchRoles.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchRoles.fulfilled, (state, action) => {
        state.loading = false;
        state.roles = action.payload;
        state.error = null;
      })
      .addCase(searchRoles.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setSelectedRole, clearError, clearRoles } = roleSlice.actions;
export default roleSlice.reducer;

