import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import api from '../../services/api';

// Types
export interface SchoolClass {
  id: number;
  className: string;
  section: string;
  classLevel: number;
  maxStudents?: number;
  capacity: number;
  currentStudents: number;
  roomNumber: string;
  description?: string;
  classTeacherId?: number;
  classTeacherName?: string;
  academicYear: string;
  status: string;
  isActive: boolean;
  createdOn?: string;
  updatedOn?: string;
  availableSeats?: number;
  occupancyPercentage?: number;
  fullClassName?: string;
  isFull?: boolean;
}

export interface ClassRequest {
  className: string;
  section: string;
  classLevel: number;
  capacity: number;
  roomNumber: string;
  academicYear: string;
  description?: string;
}

export interface ClassState {
  classes: SchoolClass[];
  activeClasses: SchoolClass[];
  selectedClass: SchoolClass | null;
  loading: boolean;
  error: string | null;
  pagination: {
    currentPage: number;
    pageSize: number;
    totalElements: number;
    totalPages: number;
  };
}

const initialState: ClassState = {
  classes: [],
  activeClasses: [],
  selectedClass: null,
  loading: false,
  error: null,
  pagination: {
    currentPage: 0,
    pageSize: 10,
    totalElements: 0,
    totalPages: 0,
  },
};

// Async Thunks

// Fetch all classes with pagination
export const fetchClasses = createAsyncThunk(
  'classes/fetchAll',
  async (
    params: {
      page?: number;
      size?: number;
      sortBy?: string;
      sortDir?: string;
    } = {},
    { rejectWithValue }
  ) => {
    try {
      const { page = 0, size = 10, sortBy = 'id', sortDir = 'asc' } = params;
      const response = await api.get('/api/v1/school-classes', {
        params: { page, size, sortBy, sortDir },
      });
      return response.data.data || response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch classes');
    }
  }
);

// Fetch active classes
export const fetchActiveClasses = createAsyncThunk(
  'classes/fetchActive',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/api/v1/school-classes/active');
      const data = response.data.data || response.data;
      return Array.isArray(data) ? data : [];
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch active classes');
    }
  }
);

// Get class by ID
export const fetchClassById = createAsyncThunk(
  'classes/fetchById',
  async (id: number, { rejectWithValue }) => {
    try {
      const response = await api.get(`/api/v1/school-classes/${id}`);
      return response.data.data || response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch class');
    }
  }
);

// Create class
export const createClass = createAsyncThunk(
  'classes/create',
  async (classData: ClassRequest, { rejectWithValue }) => {
    try {
      const response = await api.post('/api/v1/school-classes', classData);
      return response.data.data || response.data;
    } catch (error: any) {
      const errorMsg = error.response?.data?.errorMessage || error.response?.data?.message || error.message || 'Failed to create class';
      return rejectWithValue(errorMsg);
    }
  }
);

// Update class
export const updateClass = createAsyncThunk(
  'classes/update',
  async ({ id, data }: { id: number; data: ClassRequest }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/api/v1/school-classes/${id}`, data);
      return response.data.data || response.data;
    } catch (error: any) {
      const errorMsg = error.response?.data?.errorMessage || error.response?.data?.message || error.message || 'Failed to update class';
      return rejectWithValue(errorMsg);
    }
  }
);

// Delete class
export const deleteClass = createAsyncThunk(
  'classes/delete',
  async (id: number, { rejectWithValue }) => {
    try {
      const response = await api.delete(`/api/v1/school-classes/${id}`);
      
      // Check if the response indicates success
      if (response.status === 200 || response.data?.status === 'success' || response.data?.message === 'success') {
        return id;
      } else {
        return rejectWithValue('Unexpected response from server');
      }
    } catch (error: any) {
      const errorMsg = error.response?.data?.errorMessage || error.response?.data?.message || error.message || 'Failed to delete class';
      return rejectWithValue(errorMsg);
    }
  }
);

// Assign subjects to class
export const assignSubjectsToClass = createAsyncThunk(
  'classes/assignSubjects',
  async ({ classId, subjectIds }: { classId: number; subjectIds: number[] }, { rejectWithValue }) => {
    try {
      const response = await api.post(`/api/v1/school-classes/${classId}/subjects`, subjectIds);
      return { classId, subjectIds };
    } catch (error: any) {
      const errorMsg = error.response?.data?.errorMessage || error.response?.data?.message || error.message || 'Failed to assign subjects';
      return rejectWithValue(errorMsg);
    }
  }
);

// Remove subject from class
export const removeSubjectFromClass = createAsyncThunk(
  'classes/removeSubject',
  async ({ classId, subjectId }: { classId: number; subjectId: number }, { rejectWithValue }) => {
    try {
      await api.delete(`/api/v1/school-classes/${classId}/subjects/${subjectId}`);
      return { classId, subjectId };
    } catch (error: any) {
      const errorMsg = error.response?.data?.errorMessage || error.response?.data?.message || error.message || 'Failed to remove subject';
      return rejectWithValue(errorMsg);
    }
  }
);

const classSlice = createSlice({
  name: 'classes',
  initialState,
  reducers: {
    setSelectedClass: (state, action: PayloadAction<SchoolClass | null>) => {
      state.selectedClass = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    clearClasses: (state) => {
      state.classes = [];
      state.activeClasses = [];
      state.selectedClass = null;
    },
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.pagination.currentPage = action.payload;
    },
    setPageSize: (state, action: PayloadAction<number>) => {
      state.pagination.pageSize = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all classes
      .addCase(fetchClasses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchClasses.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.content) {
          // Paginated response
          state.classes = action.payload.content;
          state.pagination = {
            currentPage: action.payload.pageNumber || action.payload.number || 0,
            pageSize: action.payload.pageSize || action.payload.size || 10,
            totalElements: action.payload.totalElements || 0,
            totalPages: action.payload.totalPages || 0,
          };
        } else {
          // Simple array response
          state.classes = Array.isArray(action.payload) ? action.payload : [];
        }
        state.error = null;
      })
      .addCase(fetchClasses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Fetch active classes
      .addCase(fetchActiveClasses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchActiveClasses.fulfilled, (state, action) => {
        state.loading = false;
        state.activeClasses = action.payload;
        state.error = null;
      })
      .addCase(fetchActiveClasses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Fetch class by ID
      .addCase(fetchClassById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchClassById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedClass = action.payload;
        state.error = null;
      })
      .addCase(fetchClassById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Create class
      .addCase(createClass.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createClass.fulfilled, (state, action) => {
        state.loading = false;
        state.classes.push(action.payload);
        if (action.payload.isActive) {
          state.activeClasses.push(action.payload);
        }
        state.error = null;
      })
      .addCase(createClass.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Update class
      .addCase(updateClass.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateClass.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.classes.findIndex(c => c.id === action.payload.id);
        if (index !== -1) {
          state.classes[index] = action.payload;
        }
        const activeIndex = state.activeClasses.findIndex(c => c.id === action.payload.id);
        if (action.payload.isActive) {
          if (activeIndex === -1) {
            state.activeClasses.push(action.payload);
          } else {
            state.activeClasses[activeIndex] = action.payload;
          }
        } else if (activeIndex !== -1) {
          state.activeClasses.splice(activeIndex, 1);
        }
        state.error = null;
      })
      .addCase(updateClass.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Delete class
      .addCase(deleteClass.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteClass.fulfilled, (state, action) => {
        state.loading = false;
        state.classes = state.classes.filter(c => c.id !== action.payload);
        state.activeClasses = state.activeClasses.filter(c => c.id !== action.payload);
        state.error = null;
      })
      .addCase(deleteClass.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Assign subjects
      .addCase(assignSubjectsToClass.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(assignSubjectsToClass.fulfilled, (state) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(assignSubjectsToClass.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Remove subject
      .addCase(removeSubjectFromClass.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeSubjectFromClass.fulfilled, (state) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(removeSubjectFromClass.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setSelectedClass, clearError, clearClasses, setCurrentPage, setPageSize } = classSlice.actions;
export default classSlice.reducer;

