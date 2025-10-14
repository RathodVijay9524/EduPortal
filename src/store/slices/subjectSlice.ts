import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import api from '../../services/api';

// Types
export interface Subject {
  id: number;
  subjectCode: string;
  subjectName: string;
  description?: string;
  type: string;
  credits: number;
  totalMarks: number;
  passingMarks: number;
  department?: string;
  status: string;
  fullSubjectName?: string;
  passingPercentage?: number;
}

export interface SubjectRequest {
  subjectCode: string;
  subjectName: string;
  description?: string;
  type?: string;
  credits?: number;
  totalMarks?: number;
  passingMarks?: number;
  department?: string;
  status?: string;
}

export interface SubjectState {
  subjects: Subject[];
  activeSubjects: Subject[];
  classSubjects: Subject[]; // Subjects for a specific class
  selectedSubject: Subject | null;
  loading: boolean;
  error: string | null;
  pagination: {
    currentPage: number;
    pageSize: number;
    totalElements: number;
    totalPages: number;
  };
}

const initialState: SubjectState = {
  subjects: [],
  activeSubjects: [],
  classSubjects: [],
  selectedSubject: null,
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

// Fetch all subjects with pagination
export const fetchSubjects = createAsyncThunk(
  'subjects/fetchAll',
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
      const response = await api.get('/api/v1/subjects', {
        params: { page, size, sortBy, sortDir },
      });
      return response.data.data || response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch subjects');
    }
  }
);

// Fetch active subjects
export const fetchActiveSubjects = createAsyncThunk(
  'subjects/fetchActive',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/api/v1/subjects/active');
      const data = response.data.data || response.data;
      return Array.isArray(data) ? data : [];
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch active subjects');
    }
  }
);

// Fetch subjects by class
export const fetchSubjectsByClass = createAsyncThunk(
  'subjects/fetchByClass',
  async (classId: number, { rejectWithValue }) => {
    try {
      const response = await api.get(`/api/v1/subjects/class/${classId}`);
      const data = response.data.data || response.data;
      return Array.isArray(data) ? data : [];
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch class subjects');
    }
  }
);

// Get subject by ID
export const fetchSubjectById = createAsyncThunk(
  'subjects/fetchById',
  async (id: number, { rejectWithValue }) => {
    try {
      const response = await api.get(`/api/v1/subjects/${id}`);
      return response.data.data || response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch subject');
    }
  }
);

// Create subject
export const createSubject = createAsyncThunk(
  'subjects/create',
  async (subjectData: SubjectRequest, { rejectWithValue }) => {
    try {
      const response = await api.post('/api/v1/subjects', subjectData);
      return response.data.data || response.data;
    } catch (error: any) {
      const errorMsg = error.response?.data?.errorMessage || error.response?.data?.message || error.message || 'Failed to create subject';
      return rejectWithValue(errorMsg);
    }
  }
);

// Update subject
export const updateSubject = createAsyncThunk(
  'subjects/update',
  async ({ id, data }: { id: number; data: SubjectRequest }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/api/v1/subjects/${id}`, data);
      return response.data.data || response.data;
    } catch (error: any) {
      const errorMsg = error.response?.data?.errorMessage || error.response?.data?.message || error.message || 'Failed to update subject';
      return rejectWithValue(errorMsg);
    }
  }
);

// Delete subject
export const deleteSubject = createAsyncThunk(
  'subjects/delete',
  async (id: number, { rejectWithValue }) => {
    try {
      const response = await api.delete(`/api/v1/subjects/${id}`);
      
      if (response.status === 200 || response.data?.status === 'success' || response.data?.message === 'success') {
        return id;
      } else {
        return rejectWithValue('Unexpected response from server');
      }
    } catch (error: any) {
      const errorMsg = error.response?.data?.errorMessage || error.response?.data?.message || error.message || 'Failed to delete subject';
      return rejectWithValue(errorMsg);
    }
  }
);

// Restore subject
export const restoreSubject = createAsyncThunk(
  'subjects/restore',
  async (id: number, { rejectWithValue }) => {
    try {
      const response = await api.put(`/api/v1/subjects/${id}/restore`);
      return response.data.data || response.data;
    } catch (error: any) {
      const errorMsg = error.response?.data?.errorMessage || error.response?.data?.message || error.message || 'Failed to restore subject';
      return rejectWithValue(errorMsg);
    }
  }
);

// Search subjects
export const searchSubjects = createAsyncThunk(
  'subjects/search',
  async (
    params: {
      keyword: string;
      page?: number;
      size?: number;
    },
    { rejectWithValue }
  ) => {
    try {
      const { keyword, page = 0, size = 10 } = params;
      const response = await api.get('/api/v1/subjects/search', {
        params: { keyword, page, size },
      });
      return response.data.data || response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to search subjects');
    }
  }
);

const subjectSlice = createSlice({
  name: 'subjects',
  initialState,
  reducers: {
    setSelectedSubject: (state, action: PayloadAction<Subject | null>) => {
      state.selectedSubject = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    clearSubjects: (state) => {
      state.subjects = [];
      state.activeSubjects = [];
      state.classSubjects = [];
      state.selectedSubject = null;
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
      // Fetch all subjects
      .addCase(fetchSubjects.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSubjects.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.content) {
          state.subjects = action.payload.content;
          state.pagination = {
            currentPage: action.payload.pageNumber || action.payload.number || 0,
            pageSize: action.payload.pageSize || action.payload.size || 10,
            totalElements: action.payload.totalElements || 0,
            totalPages: action.payload.totalPages || 0,
          };
        } else {
          state.subjects = Array.isArray(action.payload) ? action.payload : [];
        }
        state.error = null;
      })
      .addCase(fetchSubjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Fetch active subjects
      .addCase(fetchActiveSubjects.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchActiveSubjects.fulfilled, (state, action) => {
        state.loading = false;
        state.activeSubjects = action.payload;
        state.error = null;
      })
      .addCase(fetchActiveSubjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Fetch subjects by class
      .addCase(fetchSubjectsByClass.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSubjectsByClass.fulfilled, (state, action) => {
        state.loading = false;
        state.classSubjects = action.payload;
        state.error = null;
      })
      .addCase(fetchSubjectsByClass.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Fetch subject by ID
      .addCase(fetchSubjectById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSubjectById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedSubject = action.payload;
        state.error = null;
      })
      .addCase(fetchSubjectById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Create subject
      .addCase(createSubject.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createSubject.fulfilled, (state, action) => {
        state.loading = false;
        state.subjects.push(action.payload);
        state.error = null;
      })
      .addCase(createSubject.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Update subject
      .addCase(updateSubject.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateSubject.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.subjects.findIndex(s => s.id === action.payload.id);
        if (index !== -1) {
          state.subjects[index] = action.payload;
        }
        state.error = null;
      })
      .addCase(updateSubject.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Delete subject
      .addCase(deleteSubject.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteSubject.fulfilled, (state, action) => {
        state.loading = false;
        state.subjects = state.subjects.filter(s => s.id !== action.payload);
        state.activeSubjects = state.activeSubjects.filter(s => s.id !== action.payload);
        state.error = null;
      })
      .addCase(deleteSubject.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Restore subject
      .addCase(restoreSubject.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(restoreSubject.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.subjects.findIndex(s => s.id === action.payload.id);
        if (index !== -1) {
          state.subjects[index] = action.payload;
        }
        state.error = null;
      })
      .addCase(restoreSubject.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Search subjects
      .addCase(searchSubjects.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchSubjects.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.content) {
          state.subjects = action.payload.content;
          state.pagination = {
            currentPage: action.payload.pageNumber || action.payload.number || 0,
            pageSize: action.payload.pageSize || action.payload.size || 10,
            totalElements: action.payload.totalElements || 0,
            totalPages: action.payload.totalPages || 0,
          };
        } else {
          state.subjects = Array.isArray(action.payload) ? action.payload : [];
        }
        state.error = null;
      })
      .addCase(searchSubjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setSelectedSubject, clearError, clearSubjects, setCurrentPage, setPageSize } = subjectSlice.actions;
export default subjectSlice.reducer;

