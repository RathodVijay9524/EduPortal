import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import api from '../../services/api';

// ==================== TYPES ====================

export interface CustomField {
  id: number;
  fieldName: string;
  fieldKey: string;
  description?: string;
  fieldType: FieldType;
  entityType: string;
  required: boolean;
  placeholder?: string;
  defaultValue?: string;
  validationRules?: Record<string, any>;
  dropdownOptions?: string[];
  displayOrder: number;
  fieldGroup?: string;
  visible: boolean;
  searchable: boolean;
  helpText?: string;
  active: boolean;
  createdOn: string;
  updatedOn: string;
}

export interface CustomFieldValue {
  id: number;
  customFieldId: number;
  customFieldKey: string;
  customFieldName: string;
  fieldType: FieldType;
  entityType: string;
  entityId: number;
  fieldValue?: string;
  multiSelectValues?: string[];
  isRequired: boolean;
  placeholder?: string;
  helpText?: string;
  createdOn: string;
  updatedOn: string;
}

export interface CustomFieldRequest {
  fieldName: string;
  fieldKey: string;
  description?: string;
  fieldType: FieldType;
  entityType: string;
  isRequired: boolean;
  placeholder?: string;
  defaultValue?: string;
  validationRules?: Record<string, any>;
  dropdownOptions?: string[];
  displayOrder?: number;
  fieldGroup?: string;
  isVisible: boolean;
  isSearchable: boolean;
  helpText?: string;
}

export interface CustomFieldValueRequest {
  customFieldId?: number;
  customFieldKey?: string;
  entityType: string;
  entityId: number;
  fieldValue?: string;
  multiSelectValues?: string[];
  fieldValues?: Record<string, string>; // For bulk operations
}

export const FieldType = {
  TEXT: 'TEXT',
  TEXTAREA: 'TEXTAREA',
  NUMBER: 'NUMBER',
  EMAIL: 'EMAIL',
  PHONE: 'PHONE',
  DATE: 'DATE',
  DATETIME: 'DATETIME',
  DROPDOWN: 'DROPDOWN',
  MULTI_SELECT: 'MULTI_SELECT',
  BOOLEAN: 'BOOLEAN',
  RADIO: 'RADIO',
  FILE: 'FILE',
  URL: 'URL',
  CURRENCY: 'CURRENCY',
  PERCENTAGE: 'PERCENTAGE',
  PASSWORD: 'PASSWORD',
  RATING: 'RATING'
} as const;

export type FieldType = typeof FieldType[keyof typeof FieldType];

export interface CustomFieldState {
  // Custom Field Definitions
  customFields: CustomField[];
  customField: CustomField | null;
  loading: boolean;
  error: string | null;
  
  // Custom Field Values
  customFieldValues: CustomFieldValue[];
  customFieldValue: CustomFieldValue | null;
  valuesLoading: boolean;
  valuesError: string | null;
  
  // Pagination
  pagination: {
    page: number;
    size: number;
    totalElements: number;
    totalPages: number;
  };
  
  // Filters
  filters: {
    entityType: string;
    fieldGroup: string;
    searchTerm: string;
  };
  
  // Available options
  availableFieldTypes: string[];
  availableEntityTypes: string[];
  fieldGroups: string[];
}

const initialState: CustomFieldState = {
  customFields: [],
  customField: null,
  loading: false,
  error: null,
  
  customFieldValues: [],
  customFieldValue: null,
  valuesLoading: false,
  valuesError: null,
  
  pagination: {
    page: 0,
    size: 10,
    totalElements: 0,
    totalPages: 0
  },
  
  filters: {
    entityType: '',
    fieldGroup: '',
    searchTerm: ''
  },
  
  availableFieldTypes: Object.values(FieldType),
  availableEntityTypes: ['student', 'teacher', 'class', 'subject', 'course', 'exam', 'assignment', 'fee', 'event'],
  fieldGroups: []
};

// ==================== ASYNC THUNKS ====================

// Custom Field Definitions

export const fetchCustomFields = createAsyncThunk(
  'customFields/fetchCustomFields',
  async (params: { page?: number; size?: number; entityType?: string; fieldGroup?: string; searchTerm?: string }) => {
    const { page = 0, size = 10, entityType, fieldGroup, searchTerm } = params;
    const queryParams = new URLSearchParams({
      page: page.toString(),
      size: size.toString(),
      ...(entityType && { entityType }),
      ...(fieldGroup && { fieldGroup }),
      ...(searchTerm && { searchTerm })
    });
    
    const response = await api.get(`/api/v1/custom-fields?${queryParams}`);
    return response.data;
  }
);

export const fetchCustomFieldsByEntityType = createAsyncThunk(
  'customFields/fetchCustomFieldsByEntityType',
  async (entityType: string) => {
    const response = await api.get(`/api/v1/custom-fields/entity/${entityType}`);
    return response.data;
  }
);

export const fetchCustomFieldById = createAsyncThunk(
  'customFields/fetchCustomFieldById',
  async (id: number) => {
    const response = await api.get(`/api/v1/custom-fields/${id}`);
    return response.data;
  }
);

export const createCustomField = createAsyncThunk(
  'customFields/createCustomField',
  async (customField: CustomFieldRequest) => {
    const response = await api.post('/api/v1/custom-fields', customField);
    return response.data;
  }
);

export const updateCustomField = createAsyncThunk(
  'customFields/updateCustomField',
  async ({ id, customField }: { id: number; customField: CustomFieldRequest }) => {
    const response = await api.put(`/api/v1/custom-fields/${id}`, customField);
    return response.data;
  }
);

export const deleteCustomField = createAsyncThunk(
  'customFields/deleteCustomField',
  async (id: number) => {
    await api.delete(`/api/v1/custom-fields/${id}`);
    return id;
  }
);

export const updateCustomFieldStatus = createAsyncThunk(
  'customFields/updateCustomFieldStatus',
  async ({ id, isActive }: { id: number; isActive: boolean }) => {
    const response = await api.patch(`/api/v1/custom-fields/${id}/status?isActive=${isActive}`);
    return response.data;
  }
);

export const updateCustomFieldsOrder = createAsyncThunk(
  'customFields/updateCustomFieldsOrder',
  async (fieldOrderMap: Record<number, number>) => {
    const response = await api.put('/api/v1/custom-fields/reorder', fieldOrderMap);
    return response.data;
  }
);

export const fetchFieldGroupsByEntityType = createAsyncThunk(
  'customFields/fetchFieldGroupsByEntityType',
  async (entityType: string) => {
    const response = await api.get(`/api/v1/custom-fields/entity/${entityType}/groups`);
    return response.data;
  }
);

// Custom Field Values

export const fetchCustomFieldValuesForEntity = createAsyncThunk(
  'customFields/fetchCustomFieldValuesForEntity',
  async ({ entityType, entityId }: { entityType: string; entityId: number }) => {
    const response = await api.get(`/api/v1/custom-fields/values/entity/${entityType}/${entityId}`);
    return response.data;
  }
);

export const saveCustomFieldValue = createAsyncThunk(
  'customFields/saveCustomFieldValue',
  async (valueRequest: CustomFieldValueRequest) => {
    const response = await api.post('/api/v1/custom-fields/values', valueRequest);
    return response.data;
  }
);

export const saveBulkCustomFieldValues = createAsyncThunk(
  'customFields/saveBulkCustomFieldValues',
  async (valueRequest: CustomFieldValueRequest) => {
    const response = await api.post('/api/v1/custom-fields/values/bulk', valueRequest);
    return response.data;
  }
);

export const updateCustomFieldValue = createAsyncThunk(
  'customFields/updateCustomFieldValue',
  async ({ id, valueRequest }: { id: number; valueRequest: CustomFieldValueRequest }) => {
    const response = await api.put(`/api/v1/custom-fields/values/${id}`, valueRequest);
    return response.data;
  }
);

export const deleteCustomFieldValue = createAsyncThunk(
  'customFields/deleteCustomFieldValue',
  async (id: number) => {
    await api.delete(`/api/v1/custom-fields/values/${id}`);
    return id;
  }
);

export const searchEntitiesByCustomFieldValues = createAsyncThunk(
  'customFields/searchEntitiesByCustomFieldValues',
  async ({ entityType, fieldKey, searchTerm }: { entityType: string; fieldKey: string; searchTerm: string }) => {
    const response = await api.get(`/api/v1/custom-fields/values/search?entityType=${entityType}&fieldKey=${fieldKey}&searchTerm=${searchTerm}`);
    return response.data;
  }
);

export const fetchCustomFieldValuesAsKeyValuePairs = createAsyncThunk(
  'customFields/fetchCustomFieldValuesAsKeyValuePairs',
  async ({ entityType, entityId }: { entityType: string; entityId: number }) => {
    const response = await api.get(`/api/v1/custom-fields/values/entity/${entityType}/${entityId}/key-value`);
    return response.data;
  }
);

// Utility functions

export const fetchAvailableFieldTypes = createAsyncThunk(
  'customFields/fetchAvailableFieldTypes',
  async () => {
    const response = await api.get('/api/v1/custom-fields/field-types');
    return response.data;
  }
);

export const fetchAvailableEntityTypes = createAsyncThunk(
  'customFields/fetchAvailableEntityTypes',
  async () => {
    const response = await api.get('/api/v1/custom-fields/entity-types');
    return response.data;
  }
);

export const validateCustomFieldConfiguration = createAsyncThunk(
  'customFields/validateCustomFieldConfiguration',
  async (customField: CustomFieldRequest) => {
    const response = await api.post('/api/v1/custom-fields/validate', customField);
    return response.data;
  }
);

// ==================== SLICE ====================

const customFieldSlice = createSlice({
  name: 'customFields',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
      state.valuesError = null;
    },
    
    clearCustomField: (state) => {
      state.customField = null;
    },
    
    clearCustomFieldValue: (state) => {
      state.customFieldValue = null;
    },
    
    clearCustomFields: (state) => {
      state.customFields = [];
      state.loading = false;
      state.error = null;
    },
    
    setFilters: (state, action: PayloadAction<Partial<CustomFieldState['filters']>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    
    clearFilters: (state) => {
      state.filters = {
        entityType: '',
        fieldGroup: '',
        searchTerm: ''
      };
    },
    
    setPagination: (state, action: PayloadAction<Partial<CustomFieldState['pagination']>>) => {
      state.pagination = { ...state.pagination, ...action.payload };
    }
  },
  
  extraReducers: (builder) => {
    // Custom Field Definitions
    builder
      .addCase(fetchCustomFields.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCustomFields.fulfilled, (state, action) => {
        state.loading = false;
        state.customFields = action.payload.content || action.payload;
        if (action.payload.pageable) {
          state.pagination = {
            page: action.payload.number,
            size: action.payload.size,
            totalElements: action.payload.totalElements,
            totalPages: action.payload.totalPages
          };
        }
      })
      .addCase(fetchCustomFields.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch custom fields';
      })
      
      .addCase(fetchCustomFieldsByEntityType.fulfilled, (state, action) => {
        state.customFields = action.payload;
      })
      
      .addCase(fetchCustomFieldById.fulfilled, (state, action) => {
        state.customField = action.payload;
      })
      
      .addCase(createCustomField.fulfilled, (state, action) => {
        state.customFields.push(action.payload);
      })
      
      .addCase(updateCustomField.fulfilled, (state, action) => {
        const index = state.customFields.findIndex(cf => cf.id === action.payload.id);
        if (index !== -1) {
          state.customFields[index] = action.payload;
        }
        if (state.customField?.id === action.payload.id) {
          state.customField = action.payload;
        }
      })
      
      .addCase(deleteCustomField.fulfilled, (state, action) => {
        state.customFields = state.customFields.filter(cf => cf.id !== action.payload);
      })
      
      .addCase(updateCustomFieldStatus.fulfilled, (state, action) => {
        const index = state.customFields.findIndex(cf => cf.id === action.payload.id);
        if (index !== -1) {
          state.customFields[index] = action.payload;
        }
      })
      
      .addCase(updateCustomFieldsOrder.fulfilled, (state, action) => {
        state.customFields = action.payload;
      })
      
      .addCase(fetchFieldGroupsByEntityType.fulfilled, (state, action) => {
        state.fieldGroups = action.payload;
      });
    
    // Custom Field Values
    builder
      .addCase(fetchCustomFieldValuesForEntity.pending, (state) => {
        state.valuesLoading = true;
        state.valuesError = null;
      })
      .addCase(fetchCustomFieldValuesForEntity.fulfilled, (state, action) => {
        state.valuesLoading = false;
        state.customFieldValues = action.payload;
      })
      .addCase(fetchCustomFieldValuesForEntity.rejected, (state, action) => {
        state.valuesLoading = false;
        state.valuesError = action.error.message || 'Failed to fetch custom field values';
      })
      
      .addCase(saveCustomFieldValue.fulfilled, (state, action) => {
        const index = state.customFieldValues.findIndex(cfv => cfv.id === action.payload.id);
        if (index !== -1) {
          state.customFieldValues[index] = action.payload;
        } else {
          state.customFieldValues.push(action.payload);
        }
      })
      
      .addCase(saveBulkCustomFieldValues.fulfilled, (state, action) => {
        // Replace existing values for the entity
        const entityType = action.payload[0]?.entityType;
        const entityId = action.payload[0]?.entityId;
        if (entityType && entityId) {
          state.customFieldValues = state.customFieldValues.filter(
            cfv => !(cfv.entityType === entityType && cfv.entityId === entityId)
          );
          state.customFieldValues.push(...action.payload);
        }
      })
      
      .addCase(updateCustomFieldValue.fulfilled, (state, action) => {
        const index = state.customFieldValues.findIndex(cfv => cfv.id === action.payload.id);
        if (index !== -1) {
          state.customFieldValues[index] = action.payload;
        }
      })
      
      .addCase(deleteCustomFieldValue.fulfilled, (state, action) => {
        state.customFieldValues = state.customFieldValues.filter(cfv => cfv.id !== action.payload);
      })
      
      .addCase(fetchCustomFieldValuesAsKeyValuePairs.fulfilled, () => {
        // Store key-value pairs in a separate state if needed
        // For now, we'll handle this in components
      });
    
    // Utility functions
    builder
      .addCase(fetchAvailableFieldTypes.fulfilled, (state, action) => {
        state.availableFieldTypes = action.payload;
      })
      
      .addCase(fetchAvailableEntityTypes.fulfilled, (state, action) => {
        state.availableEntityTypes = action.payload;
      });
  }
});

export const {
  clearError,
  clearCustomField,
  clearCustomFieldValue,
  clearCustomFields,
  setFilters,
  clearFilters,
  setPagination
} = customFieldSlice.actions;

export default customFieldSlice.reducer;
