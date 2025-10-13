import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import api from '../../services/api';

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phoNo?: string;
  about?: string;
  roles: Array<{ id: number; name: string; }> | string[];
  isDeleted?: boolean;
  deleted?: boolean;
  accountStatus?: {
    isActive: boolean;
  };
  active?: boolean;
  isActive?: boolean;
}

interface UserState {
  users: User[];
  schoolOwners: User[];
  selectedSchoolOwner: User | null;
  loading: boolean;
  error: string | null;
}

const initialState: UserState = {
  users: [],
  schoolOwners: [],
  selectedSchoolOwner: null,
  loading: false,
  error: null,
};

// Fetch all school owners (main stream users) using /api/users/filter
export const fetchSchoolOwners = createAsyncThunk(
  'users/fetchSchoolOwners',
  async (keyword: string = '', { rejectWithValue }) => {
    try {
      const response = await api.get('/api/users/filter', {
        params: {
          keyword: keyword || undefined,
          pageNumber: 0,
          pageSize: 100,
          sortBy: 'name',
          sortDir: 'asc'
        }
      });
      
      // Extract users from response (handle both wrapped and direct responses)
      const responseData = response.data.data || response.data;
      const allUsers = responseData.content || responseData || [];
      
      // Filter manually for ROLE_SUPER_USER (API doesn't support role filter)
      const superUsers = allUsers.filter((user: User) => {
        if (!user.roles || !Array.isArray(user.roles)) {
          return false;
        }
        
        return user.roles.some((role: any) => {
          let roleName = '';
          if (typeof role === 'string') {
            // Extract role name from string format like "Role(id=2, name=ROLE_SUPER_USER, ...)"
            const nameMatch = role.match(/name=([^,)]+)/);
            roleName = nameMatch ? nameMatch[1] : role;
          } else if (role && typeof role === 'object') {
            roleName = role.name || role.roleName || '';
          }
          
          return roleName === 'ROLE_SUPER_USER' || roleName.includes('ROLE_SUPER_USER');
        });
      });
      
      return superUsers;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch school owners');
    }
  }
);

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setSelectedSchoolOwner: (state, action: PayloadAction<User | null>) => {
      state.selectedSchoolOwner = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch School Owners
      .addCase(fetchSchoolOwners.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSchoolOwners.fulfilled, (state, action) => {
        state.loading = false;
        state.schoolOwners = action.payload;
        state.error = null;
        // Automatically select the first school owner if available and none selected
        if (state.schoolOwners.length > 0 && !state.selectedSchoolOwner) {
          state.selectedSchoolOwner = state.schoolOwners[0];
        }
      })
      .addCase(fetchSchoolOwners.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch school owners';
      });
  },
});

export const { setSelectedSchoolOwner, clearError } = userSlice.actions;
export default userSlice.reducer;
