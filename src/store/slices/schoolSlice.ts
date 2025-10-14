import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import api from '../../services/api';

export interface School {
  id: number;
  name: string;
  username: string;
  email: string;
  phoNo?: string;
  phone?: string;
  about?: string;
  roles: Array<{ id: number; name: string; }> | string[];
  isDeleted?: boolean;
  deleted?: boolean;
  deletedOn?: string;
  accountStatus?: {
    isActive: boolean;
  };
  active?: boolean;
  isActive?: boolean;
  createdOn?: string;
  updatedOn?: string;
}

export interface SchoolFilters {
  keyword?: string;
  page?: number;
  size?: number;
  sortBy?: string;
  sortDir?: 'asc' | 'desc';
  isDeleted?: boolean;
  isActive?: boolean;
}

interface Pagination {
  currentPage: number;
  totalPages: number;
  totalElements: number;
  pageSize: number;
}

interface SchoolState {
  schools: School[];
  allUsers: School[]; // For counting purposes
  selectedSchool: School | null;
  loading: boolean;
  error: string | null;
  pagination: Pagination;
  filters: SchoolFilters;
}

const initialState: SchoolState = {
  schools: [],
  allUsers: [], // For counting purposes
  selectedSchool: null,
  loading: false,
  error: null,
  pagination: {
    currentPage: 0,
    totalPages: 0,
    totalElements: 0,
    pageSize: 10,
  },
  filters: {
    keyword: '',
    page: 0,
    size: 10,
    sortBy: 'name',
    sortDir: 'asc',
  },
};

// Fetch all schools (main stream users with ROLE_SUPER_USER)
// API endpoints:
// All users: /api/users/filter
// Active users: /api/users/filter?isDeleted=false&isActive=true
// Deleted users: /api/users/filter?isDeleted=true
// Expired users: /api/users/filter?isDeleted=false&isActive=false
export const fetchSchools = createAsyncThunk(
  'schools/fetchSchools',
  async (filters: SchoolFilters, { rejectWithValue }) => {
    try {
      // Build params object, only include defined values
      const params: any = {
        pageNumber: filters.page || 0,
        pageSize: filters.size || 10,
        sortBy: filters.sortBy || 'name',
        sortDir: filters.sortDir || 'asc'
      };
      
      // Add optional filters only if they are defined
      if (filters.keyword !== undefined && filters.keyword !== '') {
        params.keyword = filters.keyword;
      }
      if (filters.isDeleted !== undefined) {
        params.isDeleted = filters.isDeleted;
      }
      if (filters.isActive !== undefined) {
        params.isActive = filters.isActive;
      }
      
      const response = await api.get('/api/users/filter', { params });
      
      // Extract data from response
      const responseData = response.data.data || response.data;
      const allUsers = responseData.content || responseData || [];
      
      // Extract pagination info
      const paginationData = responseData.page || responseData;
      
      // Return all users (no role filtering here - will be done in component)
      const schools = allUsers;
      
      return {
        schools,
        pagination: {
          currentPage: paginationData.number || filters.page || 0,
          totalPages: paginationData.totalPages || 1,
          totalElements: paginationData.totalElements || schools.length,
          pageSize: paginationData.size || filters.size || 10,
        }
      };
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch schools');
    }
  }
);

// Fetch all users for counting (no pagination)
export const fetchAllUsersForCount = createAsyncThunk(
  'schools/fetchAllUsersForCount',
  async (_, { rejectWithValue }) => {
    try {
      // Fetch all users with large page size to get all data
      const params = {
        pageNumber: 0,
        pageSize: 1000, // Large number to get all users
        sortBy: 'name',
        sortDir: 'asc'
      };
      
      const response = await api.get('/api/users/filter', { params });
      
      // Extract data from response
      const responseData = response.data.data || response.data;
      const allUsers = responseData.content || responseData || [];
      
      return allUsers;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch all users');
    }
  }
);

// Search schools with keyword
export const searchSchools = createAsyncThunk(
  'schools/searchSchools',
  async (filters: SchoolFilters, { rejectWithValue }) => {
    try {
      // Build params object, only include defined values
      const params: any = {
        pageNumber: filters.page || 0,
        pageSize: filters.size || 10,
        sortBy: filters.sortBy || 'name',
        sortDir: filters.sortDir || 'asc'
      };
      
      // Add optional filters only if they are defined
      if (filters.keyword !== undefined && filters.keyword !== '') {
        params.keyword = filters.keyword;
      }
      if (filters.isDeleted !== undefined) {
        params.isDeleted = filters.isDeleted;
      }
      if (filters.isActive !== undefined) {
        params.isActive = filters.isActive;
      }
      
      const response = await api.get('/api/users/filter', { params });
      
      const responseData = response.data.data || response.data;
      const allUsers = responseData.content || responseData || [];
      
      const paginationData = responseData.page || responseData;
      
      // Return all users (no role filtering here - will be done in component)
      const schools = allUsers;
      
      return {
        schools,
        pagination: {
          currentPage: paginationData.number || filters.page || 0,
          totalPages: paginationData.totalPages || 1,
          totalElements: paginationData.totalElements || schools.length,
          pageSize: paginationData.size || filters.size || 10,
        }
      };
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to search schools');
    }
  }
);

// Delete school (soft delete)
export const deleteSchool = createAsyncThunk(
  'schools/deleteSchool',
  async (id: number, { rejectWithValue }) => {
    try {
      await api.delete(`/api/users/${id}`);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete school');
    }
  }
);

// Restore school
export const restoreSchool = createAsyncThunk(
  'schools/restoreSchool',
  async (id: number, { rejectWithValue }) => {
    try {
      await api.patch(`/api/users/${id}/restore`);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to restore school');
    }
  }
);

// Hard delete school
export const hardDeleteSchool = createAsyncThunk(
  'schools/hardDeleteSchool',
  async (id: number, { rejectWithValue }) => {
    try {
      const response = await api.delete(`/api/users/${id}/permanent`);
      return id;
    } catch (error: any) {
      // Extract the actual error message from the backend response
      let errorMsg = 'Failed to permanently delete school';
      if (error.response?.data) {
        if (typeof error.response.data === 'string') {
          errorMsg = error.response.data;
        } else if (error.response.data.errorMessage) {
          errorMsg = error.response.data.errorMessage;
        } else if (error.response.data.message) {
          errorMsg = error.response.data.message;
        }
      } else if (error.message) {
        errorMsg = error.message;
      }
      
      return rejectWithValue(errorMsg);
    }
  }
);

// Update school status (activate/deactivate)
export const updateSchoolStatus = createAsyncThunk(
  'schools/updateSchoolStatus',
  async ({ id, isActive }: { id: number; isActive: boolean }, { rejectWithValue }) => {
    try {
      await api.patch(`/api/users/${id}/status`, null, {
        params: { isActive }
      });
      return { id, isActive };
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update school status');
    }
  }
);

const schoolSlice = createSlice({
  name: 'schools',
  initialState,
  reducers: {
    setSelectedSchool: (state, action: PayloadAction<School | null>) => {
      state.selectedSchool = action.payload;
    },
    setFilters: (state, action: PayloadAction<Partial<SchoolFilters>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.pagination.currentPage = action.payload;
      state.filters.page = action.payload - 1; // Convert to 0-based index
    },
    setPageSize: (state, action: PayloadAction<number>) => {
      state.pagination.pageSize = action.payload;
      state.filters.size = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    clearSchools: (state) => {
      state.schools = [];
      state.selectedSchool = null;
      state.pagination = initialState.pagination;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Schools
      .addCase(fetchSchools.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSchools.fulfilled, (state, action) => {
        state.loading = false;
        state.schools = action.payload.schools;
        state.pagination = action.payload.pagination;
        state.error = null;
      })
      .addCase(fetchSchools.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string || 'Failed to fetch schools';
      })
      
      // Fetch All Users For Count
      .addCase(fetchAllUsersForCount.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllUsersForCount.fulfilled, (state, action) => {
        state.loading = false;
        state.allUsers = action.payload;
        state.error = null;
      })
      .addCase(fetchAllUsersForCount.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string || 'Failed to fetch all users';
      })
      
      // Search Schools
      .addCase(searchSchools.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchSchools.fulfilled, (state, action) => {
        state.loading = false;
        state.schools = action.payload.schools;
        state.pagination = action.payload.pagination;
        state.error = null;
      })
      .addCase(searchSchools.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string || 'Failed to search schools';
      })
      
      // Delete School
      .addCase(deleteSchool.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteSchool.fulfilled, (state, action) => {
        state.loading = false;
        // Update the school in the list to mark as deleted
        const school = state.schools.find(s => s.id === action.payload);
        if (school) {
          school.isDeleted = true;
          school.deleted = true;
        }
      })
      .addCase(deleteSchool.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string || 'Failed to delete school';
      })
      
      // Restore School
      .addCase(restoreSchool.pending, (state) => {
        state.loading = true;
      })
      .addCase(restoreSchool.fulfilled, (state, action) => {
        state.loading = false;
        // Update the school in the list to mark as restored
        const school = state.schools.find(s => s.id === action.payload);
        if (school) {
          school.isDeleted = false;
          school.deleted = false;
        }
      })
      .addCase(restoreSchool.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string || 'Failed to restore school';
      })
      
      // Hard Delete School
      .addCase(hardDeleteSchool.pending, (state) => {
        state.loading = true;
      })
      .addCase(hardDeleteSchool.fulfilled, (state, action) => {
        state.loading = false;
        // Remove the school from the list
        state.schools = state.schools.filter(s => s.id !== action.payload);
        if (state.selectedSchool?.id === action.payload) {
          state.selectedSchool = null;
        }
      })
      .addCase(hardDeleteSchool.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string || 'Failed to permanently delete school';
      })
      
      // Update School Status
      .addCase(updateSchoolStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateSchoolStatus.fulfilled, (state, action) => {
        state.loading = false;
        // Update the school status in the list
        const school = state.schools.find(s => s.id === action.payload.id);
        if (school) {
          if (school.accountStatus) {
            school.accountStatus.isActive = action.payload.isActive;
          } else {
            school.accountStatus = { isActive: action.payload.isActive };
          }
          school.isActive = action.payload.isActive;
          school.active = action.payload.isActive;
        }
      })
      .addCase(updateSchoolStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string || 'Failed to update school status';
      });
  },
});

export const { setSelectedSchool, setFilters, setCurrentPage, setPageSize, clearError, clearSchools } = schoolSlice.actions;
export default schoolSlice.reducer;

