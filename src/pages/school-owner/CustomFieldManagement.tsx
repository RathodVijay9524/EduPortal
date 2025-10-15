import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../store';
import {
  fetchCustomFields,
  fetchCustomFieldsByEntityType,
  createCustomField,
  updateCustomField,
  deleteCustomField,
  updateCustomFieldStatus,
  fetchFieldGroupsByEntityType,
  fetchAvailableFieldTypes,
  fetchAvailableEntityTypes,
  setFilters,
  clearFilters,
  clearCustomFields,
  type CustomField,
  type CustomFieldRequest,
  FieldType
} from '../../store/slices/customFieldSlice';
import useConfirmation from '../../hooks/useConfirmation';
import { toast } from 'react-hot-toast';
import {
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  ArrowUpDown,
  Settings,
  BookOpen,
  Users,
  GraduationCap,
  Calendar,
  FileText,
  DollarSign,
  Library,
  Award,
  RefreshCw,
  MoreHorizontal
} from 'lucide-react';

const CustomFieldManagement: React.FC = () => {
  const dispatch = useDispatch();
  const { customFields, loading, error, filters, pagination, fieldGroups, availableFieldTypes, availableEntityTypes } = useSelector(
    (state: RootState) => state.customFields
  );

  // Debug logging
  useEffect(() => {
    console.log('🔍 CustomFieldManagement: Redux state updated:', {
      customFieldsCount: customFields.length,
      customFields: customFields.map(cf => ({ id: cf.id, name: cf.fieldName, active: cf.active, visible: cf.visible }))
    });
  }, [customFields]);

  // Local state
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedCustomField, setSelectedCustomField] = useState<CustomField | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEntityType, setSelectedEntityType] = useState('');
  const [selectedFieldGroup, setSelectedFieldGroup] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  // Confirmation hook
  const { confirm, ConfirmationModal } = useConfirmation();

  // Load data on component mount
  useEffect(() => {
    console.log('🔄 CustomFieldManagement: Loading data on mount...');
    dispatch(fetchCustomFields({ page: 0, size: 10 }));
    dispatch(fetchAvailableFieldTypes());
    dispatch(fetchAvailableEntityTypes());
  }, [dispatch]);

  // Force refresh data when component becomes visible
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        console.log('🔄 Page became visible - refreshing data...');
        dispatch(fetchCustomFields({ page: 0, size: 10 }));
      }
    };
    
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [dispatch]);

  // Force refresh on page focus
  useEffect(() => {
    const handleFocus = () => {
      console.log('🔄 Window focused - refreshing data...');
      dispatch(fetchCustomFields({ page: 0, size: 10 }));
    };
    
    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, [dispatch]);

  // Load field groups when entity type changes
  useEffect(() => {
    if (selectedEntityType) {
      dispatch(fetchFieldGroupsByEntityType(selectedEntityType));
    }
  }, [selectedEntityType, dispatch]);

  // Handle search
  const handleSearch = () => {
    dispatch(setFilters({
      searchTerm,
      entityType: selectedEntityType,
      fieldGroup: selectedFieldGroup
    }));
    dispatch(fetchCustomFields({
      page: 0,
      size: pagination.size,
      searchTerm,
      entityType: selectedEntityType || undefined,
      fieldGroup: selectedFieldGroup || undefined
    }));
  };

  // Handle clear filters
  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedEntityType('');
    setSelectedFieldGroup('');
    dispatch(clearFilters());
    dispatch(fetchCustomFields({ page: 0, size: pagination.size }));
  };

  // Handle add custom field
  const handleAddCustomField = (customFieldData: CustomFieldRequest) => {
    dispatch(createCustomField(customFieldData))
      .unwrap()
      .then(() => {
        toast.success('Custom field created successfully!');
        setShowAddModal(false);
        dispatch(fetchCustomFields({
          page: pagination.page,
          size: pagination.size,
          ...filters
        }));
      })
      .catch((error) => {
        toast.error(error.message || 'Failed to create custom field');
      });
  };

  // Handle edit custom field
  const handleEditCustomField = (customFieldData: CustomFieldRequest) => {
    if (!selectedCustomField) return;

    dispatch(updateCustomField({ id: selectedCustomField.id, customField: customFieldData }))
      .unwrap()
      .then(() => {
        toast.success('Custom field updated successfully!');
        setShowEditModal(false);
        setSelectedCustomField(null);
        dispatch(fetchCustomFields({
          page: pagination.page,
          size: pagination.size,
          ...filters
        }));
      })
      .catch((error) => {
        toast.error(error.message || 'Failed to update custom field');
      });
  };

  // Handle delete custom field
  const handleDeleteCustomField = (customField: CustomField) => {
    confirm(
      `Are you sure you want to delete the custom field "${customField.fieldName}"? This action cannot be undone.`,
      async () => {
        dispatch(deleteCustomField(customField.id))
          .unwrap()
          .then(() => {
            toast.success('Custom field deleted successfully!');
            dispatch(fetchCustomFields({
              page: pagination.page,
              size: pagination.size,
              ...filters
            }));
          })
          .catch((error) => {
            toast.error(error.message || 'Failed to delete custom field');
          });
      },
      {
        title: 'Delete Custom Field',
        type: 'danger',
        confirmText: 'Delete',
        cancelText: 'Cancel'
      }
    );
  };

  // Handle toggle status
  const handleToggleStatus = (customField: CustomField) => {
        const action = customField.active ? 'deactivate' : 'activate';
        console.log(`🔧 Toggling status for field ${customField.id}: ${customField.active} -> ${!customField.active}`);
    
    confirm(
      `Are you sure you want to ${action} the custom field "${customField.fieldName}"?`,
      async () => {
        try {
          console.log(`🔄 Dispatching updateCustomFieldStatus for field ${customField.id}`);
            const result = await dispatch(updateCustomFieldStatus({ id: customField.id, isActive: !customField.active }));
          
          if (updateCustomFieldStatus.fulfilled.match(result)) {
            console.log('✅ Status updated successfully:', result.payload);
            toast.success(`Custom field ${action}d successfully!`);
            
            // Force refresh the data
            console.log('🔄 Refreshing custom fields data...');
            dispatch(fetchCustomFields({
              page: pagination.page,
              size: pagination.size,
              ...filters
            }));
          } else {
            console.error('❌ Status update failed:', result);
            toast.error(`Failed to ${action} custom field`);
          }
        } catch (error) {
          console.error('❌ Error in handleToggleStatus:', error);
          toast.error(`Failed to ${action} custom field`);
        }
      },
      {
        title: `${action.charAt(0).toUpperCase() + action.slice(1)} Custom Field`,
            type: customField.active ? 'warning' : 'success',
        confirmText: action.charAt(0).toUpperCase() + action.slice(1),
        cancelText: 'Cancel'
      }
    );
  };

  // Handle edit click
  const handleEditClick = (customField: CustomField) => {
    setSelectedCustomField(customField);
    setShowEditModal(true);
  };

  // Get entity type icon
  const getEntityTypeIcon = (entityType: string) => {
    switch (entityType) {
      case 'student':
        return <GraduationCap className="w-4 h-4 text-blue-500" />;
      case 'teacher':
        return <Users className="w-4 h-4 text-green-500" />;
      case 'class':
        return <BookOpen className="w-4 h-4 text-purple-500" />;
      case 'subject':
        return <FileText className="w-4 h-4 text-orange-500" />;
      case 'fee':
        return <DollarSign className="w-4 h-4 text-yellow-500" />;
      case 'event':
        return <Calendar className="w-4 h-4 text-red-500" />;
      case 'library':
        return <Library className="w-4 h-4 text-indigo-500" />;
      default:
        return <Settings className="w-4 h-4 text-gray-500" />;
    }
  };

  // Get field type badge color
  const getFieldTypeBadgeColor = (fieldType: string) => {
    switch (fieldType) {
      case 'TEXT':
      case 'TEXTAREA':
        return 'bg-blue-100 text-blue-800';
      case 'NUMBER':
      case 'CURRENCY':
      case 'PERCENTAGE':
        return 'bg-green-100 text-green-800';
      case 'DATE':
      case 'DATETIME':
        return 'bg-purple-100 text-purple-800';
      case 'DROPDOWN':
      case 'MULTI_SELECT':
        return 'bg-orange-100 text-orange-800';
      case 'EMAIL':
      case 'URL':
        return 'bg-cyan-100 text-cyan-800';
      case 'BOOLEAN':
      case 'RADIO':
        return 'bg-pink-100 text-pink-800';
      case 'FILE':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Custom Fields Management</h1>
          <p className="text-gray-600">Define and manage custom fields for your school</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => {
              console.log('🔄 FORCE REFRESH - Clearing cache and reloading...');
              // Clear Redux state first
              dispatch(clearCustomFields());
              // Force complete refresh with cache busting
              setTimeout(() => {
                dispatch(fetchCustomFields({ page: 0, size: 10 }));
                dispatch(fetchAvailableFieldTypes());
                dispatch(fetchAvailableEntityTypes());
              }, 100);
              toast.success('Cache cleared and data refreshed!');
            }}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Force Refresh</span>
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Custom Field</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Settings className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Fields</p>
              <p className="text-2xl font-bold text-gray-900">{customFields.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <Eye className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Fields</p>
              <p className="text-2xl font-bold text-gray-900">
                {customFields.filter(cf => cf.active).length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <GraduationCap className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Student Fields</p>
              <p className="text-2xl font-bold text-gray-900">
                {customFields.filter(cf => cf.entityType === 'student').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Users className="w-6 h-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Teacher Fields</p>
              <p className="text-2xl font-bold text-gray-900">
                {customFields.filter(cf => cf.entityType === 'teacher').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search custom fields..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Entity Type Filter */}
          <div className="lg:w-48">
            <select
              value={selectedEntityType}
              onChange={(e) => setSelectedEntityType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Entity Types</option>
              {availableEntityTypes.map((type) => (
                <option key={type} value={type}>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Field Group Filter */}
          <div className="lg:w-48">
            <select
              value={selectedFieldGroup}
              onChange={(e) => setSelectedFieldGroup(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={!selectedEntityType}
            >
              <option value="">All Field Groups</option>
              {fieldGroups.map((group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              ))}
            </select>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-2">
            <button
              onClick={handleSearch}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
            >
              <Search className="w-4 h-4" />
              <span>Search</span>
            </button>
            <button
              onClick={handleClearFilters}
              className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
            >
              <Filter className="w-4 h-4" />
              <span>Clear</span>
            </button>
          </div>
        </div>
      </div>

      {/* Custom Fields Table */}
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Field Details
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Entity Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Field Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Group
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Properties
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                    Loading custom fields...
                  </td>
                </tr>
              ) : customFields.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                    No custom fields found. Create your first custom field to get started.
                  </td>
                </tr>
              ) : (
                customFields.map((customField) => (
                  <tr key={customField.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {customField.fieldName}
                        </div>
                        <div className="text-sm text-gray-500">
                          Key: {customField.fieldKey}
                        </div>
                        {customField.description && (
                          <div className="text-xs text-gray-400 mt-1">
                            {customField.description}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        {getEntityTypeIcon(customField.entityType)}
                        <span className="text-sm text-gray-900 capitalize">
                          {customField.entityType}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getFieldTypeBadgeColor(customField.fieldType)}`}>
                        {customField.fieldType.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {customField.fieldGroup || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-wrap gap-1">
                        {customField.isRequired && (
                          <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800">
                            Required
                          </span>
                        )}
                        {customField.isSearchable && (
                          <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                            Searchable
                          </span>
                        )}
                        {!customField.isVisible && (
                          <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">
                            Hidden
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        customField.active 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {customField.active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleEditClick(customField)}
                          className="text-blue-600 hover:text-blue-900 p-1 rounded transition-colors"
                          title="Edit custom field"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleToggleStatus(customField)}
                          className={`p-1 rounded transition-colors ${
                            customField.active 
                              ? 'text-orange-600 hover:text-orange-900' 
                              : 'text-green-600 hover:text-green-900'
                          }`}
                          title={customField.active ? 'Deactivate' : 'Activate'}
                        >
                          {customField.active ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                        <button
                          onClick={() => handleDeleteCustomField(customField)}
                          className="text-red-600 hover:text-red-900 p-1 rounded transition-colors"
                          title="Delete custom field"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Custom Field Modal */}
      {showAddModal && (
        <CustomFieldModal
          isOpen={showAddModal}
          onClose={() => setShowAddModal(false)}
          onSubmit={handleAddCustomField}
          title="Add Custom Field"
          availableFieldTypes={availableFieldTypes}
          availableEntityTypes={availableEntityTypes}
        />
      )}

      {/* Edit Custom Field Modal */}
      {showEditModal && selectedCustomField && (
        <CustomFieldModal
          isOpen={showEditModal}
          onClose={() => {
            setShowEditModal(false);
            setSelectedCustomField(null);
          }}
          onSubmit={handleEditCustomField}
          title="Edit Custom Field"
          customField={selectedCustomField}
          availableFieldTypes={availableFieldTypes}
          availableEntityTypes={availableEntityTypes}
        />
      )}
      
      {/* Confirmation Modal */}
      <ConfirmationModal />
    </div>
  );
};

// Custom Field Modal Component
interface CustomFieldModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (customField: CustomFieldRequest) => void;
  title: string;
  customField?: CustomField | null;
  availableFieldTypes: string[];
  availableEntityTypes: string[];
}

const CustomFieldModal: React.FC<CustomFieldModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  title,
  customField,
  availableFieldTypes,
  availableEntityTypes
}) => {
  const [formData, setFormData] = useState<CustomFieldRequest>({
    fieldName: '',
    fieldKey: '',
    description: '',
    fieldType: FieldType.TEXT,
        entityType: 'worker',
    isRequired: false,
    placeholder: '',
    defaultValue: '',
    validationRules: {},
    dropdownOptions: [],
    displayOrder: 0,
    fieldGroup: '',
    isVisible: true,
    isSearchable: false,
    helpText: ''
  });

  // Initialize form data when editing
  useEffect(() => {
    if (customField) {
      setFormData({
        fieldName: customField.fieldName,
        fieldKey: customField.fieldKey,
        description: customField.description || '',
        fieldType: customField.fieldType as FieldType,
        entityType: customField.entityType,
        isRequired: customField.isRequired,
        placeholder: customField.placeholder || '',
        defaultValue: customField.defaultValue || '',
        validationRules: customField.validationRules || {},
        dropdownOptions: customField.dropdownOptions || [],
        displayOrder: customField.displayOrder,
        fieldGroup: customField.fieldGroup || '',
        isVisible: customField.isVisible,
        isSearchable: customField.isSearchable,
        helpText: customField.helpText || ''
      });
    } else {
      setFormData({
        fieldName: '',
        fieldKey: '',
        description: '',
        fieldType: FieldType.TEXT,
        entityType: 'WORKER',
        isRequired: false,
        placeholder: '',
        defaultValue: '',
        validationRules: {},
        dropdownOptions: [],
        displayOrder: 0,
        fieldGroup: '',
        isVisible: true,
        isSearchable: false,
        helpText: ''
      });
    }
  }, [customField]);

  // Auto-generate field key from field name
  const handleFieldNameChange = (value: string) => {
    setFormData(prev => ({
      ...prev,
      fieldName: value,
      fieldKey: prev.fieldKey || value.toLowerCase().replace(/[^a-z0-9]/g, '_')
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleInputChange = (field: keyof CustomFieldRequest, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">{title}</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Field Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Field Name *
                </label>
                <input
                  type="text"
                  value={formData.fieldName}
                  onChange={(e) => handleFieldNameChange(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              {/* Field Key */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Field Key *
                </label>
                <input
                  type="text"
                  value={formData.fieldKey}
                  onChange={(e) => handleInputChange('fieldKey', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                  pattern="^[a-zA-Z][a-zA-Z0-9_]*$"
                  title="Must start with a letter and contain only letters, numbers, and underscores"
                />
              </div>

              {/* Entity Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Entity Type *
                </label>
                <select
                  value={formData.entityType}
                  onChange={(e) => handleInputChange('entityType', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  {availableEntityTypes.map((type) => (
                    <option key={type} value={type}>
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Field Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Field Type *
                </label>
                <select
                  value={formData.fieldType}
                  onChange={(e) => handleInputChange('fieldType', e.target.value as FieldType)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  {availableFieldTypes.map((type) => (
                    <option key={type} value={type}>
                      {type.replace('_', ' ')}
                    </option>
                  ))}
                </select>
              </div>

              {/* Field Group */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Field Group
                </label>
                <input
                  type="text"
                  value={formData.fieldGroup}
                  onChange={(e) => handleInputChange('fieldGroup', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Personal Info, Academic"
                />
              </div>

              {/* Display Order */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Display Order
                </label>
                <input
                  type="number"
                  value={formData.displayOrder}
                  onChange={(e) => handleInputChange('displayOrder', parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="0"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Describe the purpose of this field"
              />
            </div>

            {/* Properties */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={formData.isRequired}
                  onChange={(e) => handleInputChange('isRequired', e.target.checked)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">Required</span>
              </label>

              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={formData.isVisible}
                  onChange={(e) => handleInputChange('isVisible', e.target.checked)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">Visible</span>
              </label>

              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={formData.isSearchable}
                  onChange={(e) => handleInputChange('isSearchable', e.target.checked)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">Searchable</span>
              </label>
            </div>

            {/* Placeholder and Default Value */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Placeholder Text
                </label>
                <input
                  type="text"
                  value={formData.placeholder}
                  onChange={(e) => handleInputChange('placeholder', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Default Value
                </label>
                <input
                  type="text"
                  value={formData.defaultValue}
                  onChange={(e) => handleInputChange('defaultValue', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Help Text */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Help Text
              </label>
              <input
                type="text"
                value={formData.helpText}
                onChange={(e) => handleInputChange('helpText', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Additional help text for users"
              />
            </div>

            {/* Dropdown Options (for dropdown and multi-select fields) */}
            {(formData.fieldType === FieldType.DROPDOWN || formData.fieldType === FieldType.MULTI_SELECT) && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Dropdown Options
                </label>
                <div className="space-y-2">
                  {formData.dropdownOptions?.map((option, index) => (
                    <div key={index} className="flex space-x-2">
                      <input
                        type="text"
                        value={option}
                        onChange={(e) => {
                          const newOptions = [...(formData.dropdownOptions || [])];
                          newOptions[index] = e.target.value;
                          handleInputChange('dropdownOptions', newOptions);
                        }}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder={`Option ${index + 1}`}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const newOptions = [...(formData.dropdownOptions || [])];
                          newOptions.splice(index, 1);
                          handleInputChange('dropdownOptions', newOptions);
                        }}
                        className="px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      const newOptions = [...(formData.dropdownOptions || []), ''];
                      handleInputChange('dropdownOptions', newOptions);
                    }}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Add Option
                  </button>
                </div>
              </div>
            )}

            {/* Form Actions */}
            <div className="flex justify-end space-x-3 pt-6 border-t">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                {customField ? 'Update' : 'Create'} Custom Field
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CustomFieldManagement;
