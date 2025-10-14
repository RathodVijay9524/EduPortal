import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import api from '../../services/api';

// Types
export interface Student {
  id: number;
  name: string;
  username: string;
  email: string;
  phoNo?: string;
  phone?: string; // Alias for phoNo for compatibility
  about?: string;
  imageName?: string;
  isDeleted: boolean;
  deletedOn?: string;
  accountStatus: {
    isActive: boolean;
  };
  userId: number;
  currentClassId?: number;
  currentClassName?: string;
  rollNumber?: string;
  admissionNumber?: string;
  parentEmail?: string;
  parentPhone?: string;
  dateOfBirth?: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  studentId?: string;
  createdAt?: string;
  class?: {
    id: number;
    className: string;
    section?: string;
    academicYear?: string;
  };
  roles: Array<{
    id: number;
    name: string;
  }>;
}

export interface StudentRequest {
  name: string;
  username: string;
  email: string;
  password: string;
  phoNo?: string;
  about?: string;
  currentClassId?: number;
  roles: string[];
}

export interface StudentFilters {
  type?: 'all' | 'active' | 'deleted' | 'expired' | 'search';
  isDeleted?: boolean;
  isActive?: boolean;
  keyword?: string;
  page?: number;
  size?: number;
}

export interface StudentsState {
  students: Student[];
  loading: boolean;
  error: string | null;
  pagination: {
    currentPage: number;
    totalPages: number;
    totalElements: number;
    size: number;
  };
  filters: StudentFilters;
  selectedStudent: Student | null;
  showAddModal: boolean;
  showEditModal: boolean;
  showViewModal: boolean;
}

const initialState: StudentsState = {
  students: [],
  loading: false,
  error: null,
  pagination: {
    currentPage: 0,
    totalPages: 0,
    totalElements: 0,
    size: 10,
  },
  filters: {
    type: 'all',
    // No isDeleted or isActive filters - get ALL workers
    keyword: '',
    page: 0,
    size: 100, // Get more records
  },
  selectedStudent: null,
  showAddModal: false,
  showEditModal: false,
  showViewModal: false,
};

// Async thunks - Get ALL workers like working userSlice
export const fetchStudents = createAsyncThunk(
  'students/fetchStudents',
  async (filters: StudentFilters, { getState }) => {
    const state = getState() as any;
    const user = state.auth.user;
    
    if (!user?.id) {
      throw new Error('User not authenticated');
    }

    // Get ALL workers - no backend filtering like working userSlice
    const params = new URLSearchParams();
    params.append('page', (filters.page || 0).toString());
    params.append('size', '100'); // Get more records to ensure we get all workers

    // Only add keyword search if provided
    if (filters.keyword) {
      params.append('keyword', filters.keyword);
    }

    const apiUrl = `/api/v1/workers/superuser/${user.id}/advanced-filter?${params}`;
    console.log('🔍 Fetching ALL workers with URL:', apiUrl);
    console.log('🔍 Filters object:', filters);
    
    const response = await api.get(apiUrl);
    console.log('📥 API Response - ALL workers:', response.data);
    
    return response.data;
  }
);

// Fetch workers by school owner using super-user role
export const fetchWorkersBySchoolOwner = createAsyncThunk(
  'students/fetchWorkersBySchoolOwner',
  async ({ schoolOwnerId, filters }: { schoolOwnerId: number, filters: StudentFilters }, { getState }) => {
    const state = getState() as any;
    const user = state.auth.user;
    
    if (!user?.id) {
      throw new Error('User not authenticated');
    }

    // Get workers filtered by school owner using super-user role
    const params = new URLSearchParams();
    params.append('page', (filters.page || 0).toString());
    params.append('size', '100');

    // Only add keyword search if provided
    if (filters.keyword) {
      params.append('keyword', filters.keyword);
    }

    // Use super-user endpoint with school owner ID
    const apiUrl = `/api/v1/workers/superuser/${schoolOwnerId}/advanced-filter?${params}`;
    console.log('🔍 Fetching workers for school owner with URL:', apiUrl);
    console.log('🔍 School Owner ID:', schoolOwnerId);
    console.log('🔍 Filters object:', filters);
    
    const response = await api.get(apiUrl);
    console.log('📥 API Response - Workers for school owner:', response.data);
    
    return response.data;
  }
);

export const searchStudents = createAsyncThunk(
  'students/searchStudents',
  async (filters: StudentFilters, { getState }) => {
    const state = getState() as any;
    const user = state.auth.user;
    
    if (!user?.id) {
      throw new Error('User not authenticated');
    }

    // Use advanced filter for search functionality
    const params = new URLSearchParams();
    if (filters.keyword) params.append('keyword', filters.keyword);
    if (filters.isDeleted !== undefined) params.append('isDeleted', filters.isDeleted.toString());
    if (filters.isActive !== undefined) params.append('isActive', filters.isActive.toString());
    if (filters.page !== undefined) params.append('page', filters.page.toString());
    if (filters.size !== undefined) params.append('size', filters.size.toString());

    const response = await api.get(`/api/v1/workers/superuser/${user.id}/advanced-filter?${params}`);
    return response.data;
  }
);

export const createStudent = createAsyncThunk(
  'students/createStudent',
  async (studentData: StudentRequest, { getState }) => {
    const state = getState() as any;
    const user = state.auth.user;
    
    if (!user?.id) {
      throw new Error('User not authenticated');
    }

    const response = await api.post('/api/v1/workers', studentData);
    return response.data;
  }
);

export const updateStudent = createAsyncThunk(
  'students/updateStudent',
  async ({ id, studentData }: { id: number; studentData: StudentRequest }) => {
    const response = await api.put(`/api/v1/workers/${id}`, studentData);
    return response.data;
  }
);

export const deleteStudent = createAsyncThunk(
  'students/deleteStudent',
  async (id: number) => {
    // Use soft delete endpoint from Thymeleaf code: GET /api/v1/workers/soft/{id}
    await api.get(`/api/v1/workers/soft/${id}`);
    return id;
  }
);

export const restoreStudent = createAsyncThunk(
  'students/restoreStudent',
  async (id: number) => {
    // Use restore endpoint from Thymeleaf code: GET /api/v1/workers/restore/{id}
    await api.get(`/api/v1/workers/restore/${id}`);
    return id;
  }
);

export const hardDeleteStudent = createAsyncThunk(
  'students/hardDeleteStudent',
  async (id: number) => {
    await api.delete(`/api/v1/workers/${id}/permanent`);
    return id;
  }
);

export const updateStudentStatus = createAsyncThunk(
  'students/updateStudentStatus',
  async ({ id, isActive }: { id: number; isActive: boolean }) => {
    await api.patch(`/api/v1/workers/${id}/status`, null, {
      params: { isActive }
    });
    return { id, isActive };
  }
);

export const fetchStudentById = createAsyncThunk(
  'students/fetchStudentById',
  async (id: number) => {
    const response = await api.get(`/api/v1/workers/${id}`);
    return response.data;
  }
);

const studentsSlice = createSlice({
  name: 'students',
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<Partial<StudentFilters>>) => {
      // Direct replacement like working userSlice - no merging!
      state.filters = action.payload;
    },
    clearFilters: (state) => {
      state.filters = {
        isDeleted: false,
        isActive: true,
        keyword: '',
        page: 0,
        size: 10,
      };
    },
    setSelectedStudent: (state, action: PayloadAction<Student | null>) => {
      state.selectedStudent = action.payload;
    },
    showAddModal: (state) => {
      state.showAddModal = true;
    },
    hideAddModal: (state) => {
      state.showAddModal = false;
    },
    showEditModal: (state, action: PayloadAction<Student>) => {
      state.selectedStudent = action.payload;
      state.showEditModal = true;
    },
    hideEditModal: (state) => {
      state.showEditModal = false;
      state.selectedStudent = null;
    },
    showViewModal: (state, action: PayloadAction<Student>) => {
      state.selectedStudent = action.payload;
      state.showViewModal = true;
    },
    hideViewModal: (state) => {
      state.showViewModal = false;
      state.selectedStudent = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch students
      .addCase(fetchStudents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.loading = false;
        // Handle the wrapped API response structure - store ALL workers like userSlice
        const responseData = action.payload.data || action.payload;
        const allWorkers = responseData.content || responseData || [];
        
        console.log('🔍 DEBUG - Total workers from API:', allWorkers.length);
        console.log('🔍 DEBUG - First 5 workers with ALL fields:');
        allWorkers.slice(0, 5).forEach(w => {
          console.log(`  - ${w.name}:`, {
            roles: w.roles?.map(r => r.name || r).join(', '),
            isDeleted: w.isDeleted,
            deleted: w.deleted,
            accountStatus: w.accountStatus,
            active: w.active,
            isActive: w.isActive
          });
        });
        
        // Store ALL workers - no client-side filtering like userSlice
        state.students = allWorkers;
        state.pagination = {
          currentPage: responseData.number || 0,
          totalPages: responseData.totalPages || 0,
          totalElements: responseData.totalElements || 0,
          size: responseData.size || 10,
        };
      })
      .addCase(fetchStudents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch students';
      })
      // Fetch workers by school owner
      .addCase(fetchWorkersBySchoolOwner.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWorkersBySchoolOwner.fulfilled, (state, action) => {
        state.loading = false;
        // Handle the wrapped API response structure - store workers for selected school owner
        const responseData = action.payload.data || action.payload;
        const allWorkers = responseData.content || responseData || [];
        
        console.log('🔍 DEBUG - Workers for school owner from API:', allWorkers.length);
        console.log('🔍 DEBUG - First 5 workers with ALL fields:');
        allWorkers.slice(0, 5).forEach(w => {
          console.log(`  - ${w.name}:`, {
            roles: w.roles?.map(r => r.name || r).join(', '),
            isDeleted: w.isDeleted,
            deleted: w.deleted,
            accountStatus: w.accountStatus,
            active: w.active,
            isActive: w.isActive
          });
        });
        
        // Store ALL workers for the selected school owner - no client-side filtering like userSlice
        state.students = allWorkers;
        state.pagination = {
          currentPage: responseData.number || 0,
          totalPages: responseData.totalPages || 0,
          totalElements: responseData.totalElements || 0,
          size: responseData.size || 10,
        };
      })
      .addCase(fetchWorkersBySchoolOwner.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch workers for school owner';
      })
      
      // Search students
      .addCase(searchStudents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchStudents.fulfilled, (state, action) => {
        state.loading = false;
        // Handle the wrapped API response structure
        const responseData = action.payload.data || action.payload;
        const allWorkers = responseData.content || responseData || [];
        
        // Filter only students (ROLE_STUDENT) - Same as Thymeleaf
        const students = allWorkers.filter(worker => {
          if (!worker.roles || !Array.isArray(worker.roles)) return false;
          return worker.roles.some(role => {
            const roleName = typeof role === 'string' ? role : (role?.name || '');
            return roleName === 'ROLE_STUDENT' || roleName.includes('ROLE_STUDENT');
          });
        });
        
        console.log(`✅ SEARCH: Found ${students.length} students out of ${allWorkers.length} workers`);
        
        state.students = students;
        state.pagination = {
          currentPage: responseData.number || 0,
          totalPages: responseData.totalPages || 0,
          totalElements: students.length,
          size: responseData.size || 10,
        };
      })
      .addCase(searchStudents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to search students';
      })
      
      // Create student
      .addCase(createStudent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createStudent.fulfilled, (state, action) => {
        state.loading = false;
        state.students.unshift(action.payload);
        state.showAddModal = false;
      })
      .addCase(createStudent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to create student';
      })
      
      // Update student
      .addCase(updateStudent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateStudent.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.students.findIndex(student => student.id === action.payload.id);
        if (index !== -1) {
          state.students[index] = action.payload;
        }
        state.showEditModal = false;
        state.selectedStudent = null;
      })
      .addCase(updateStudent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update student';
      })
      
      // Delete student
      .addCase(deleteStudent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteStudent.fulfilled, (state, action) => {
        state.loading = false;
        state.students = state.students.filter(student => student.id !== action.payload);
      })
      .addCase(deleteStudent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to delete student';
      })
      
      // Restore student
      .addCase(restoreStudent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(restoreStudent.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.students.findIndex(student => student.id === action.payload);
        if (index !== -1) {
          state.students[index].isDeleted = false;
        }
      })
      .addCase(restoreStudent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to restore student';
      })
      
      // Hard delete student
      .addCase(hardDeleteStudent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(hardDeleteStudent.fulfilled, (state, action) => {
        state.loading = false;
        state.students = state.students.filter(student => student.id !== action.payload);
      })
      .addCase(hardDeleteStudent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to permanently delete student';
      })
      
      // Update student status
      .addCase(updateStudentStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateStudentStatus.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.students.findIndex(student => student.id === action.payload.id);
        if (index !== -1) {
          state.students[index].accountStatus = { isActive: action.payload.isActive };
        }
      })
      .addCase(updateStudentStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update student status';
      })
      
      // Fetch student by ID
      .addCase(fetchStudentById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStudentById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedStudent = action.payload;
      })
      .addCase(fetchStudentById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch student details';
      });
  },
});

export const {
  setFilters,
  clearFilters,
  setSelectedStudent,
  showAddModal,
  hideAddModal,
  showEditModal,
  hideEditModal,
  showViewModal,
  hideViewModal,
  clearError,
} = studentsSlice.actions;

export default studentsSlice.reducer;
