import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../store';
import {
  fetchCustomFieldValuesForEntity,
  saveBulkCustomFieldValues,
  type CustomField,
  FieldType,
  type CustomFieldValueRequest
} from '../../store/slices/customFieldSlice';
// import { toast } from 'react-hot-toast';

interface DynamicFormRendererProps {
  entityType: string;
  entityId: number;
  customFields: CustomField[];
  onValuesChange?: (values: Record<string, any>) => void;
  readonly?: boolean;
  className?: string;
}

interface FormValues {
  [key: string]: any;
}

const DynamicFormRenderer: React.FC<DynamicFormRendererProps> = ({
  entityType,
  entityId,
  customFields,
  onValuesChange,
  readonly = false,
  className = ''
}) => {
  const dispatch = useDispatch();
  const { customFieldValues, valuesLoading } = useSelector((state: RootState) => state.customFields);
  
  const [formValues, setFormValues] = useState<FormValues>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Load existing custom field values
  useEffect(() => {
    if (entityId) {
      dispatch(fetchCustomFieldValuesForEntity({ entityType, entityId }));
    }
  }, [dispatch, entityType, entityId]);

  // Initialize form values from loaded custom field values
  useEffect(() => {
    if (customFieldValues.length > 0) {
      const initialValues: FormValues = {};
      customFieldValues.forEach((value) => {
        if (value.fieldType === FieldType.MULTI_SELECT && value.multiSelectValues) {
          initialValues[value.customFieldKey] = value.multiSelectValues;
        } else {
          initialValues[value.customFieldKey] = value.fieldValue;
        }
      });
      setFormValues(initialValues);
      onValuesChange?.(initialValues);
    }
  }, [customFieldValues, onValuesChange]);

  // Initialize form values with default values from custom fields
  useEffect(() => {
    const initialValues: FormValues = {};
    customFields.forEach((field) => {
      if (!(field.fieldKey in formValues)) {
        if (field.defaultValue) {
          initialValues[field.fieldKey] = field.defaultValue;
        } else {
          // Set default values based on field type
          switch (field.fieldType) {
            case FieldType.BOOLEAN:
              initialValues[field.fieldKey] = false;
              break;
            case FieldType.NUMBER:
            case FieldType.CURRENCY:
            case FieldType.PERCENTAGE:
              initialValues[field.fieldKey] = '';
              break;
            case FieldType.MULTI_SELECT:
              initialValues[field.fieldKey] = [];
              break;
            default:
              initialValues[field.fieldKey] = '';
          }
        }
      }
    });
    
    if (Object.keys(initialValues).length > 0) {
      setFormValues(prev => ({ ...prev, ...initialValues }));
      onValuesChange?.({ ...formValues, ...initialValues });
    }
  }, [customFields, onValuesChange]);

  const handleInputChange = (fieldKey: string, value: any) => {
    const newValues = { ...formValues, [fieldKey]: value };
    setFormValues(newValues);
    onValuesChange?.(newValues);
    
    // Clear error for this field
    if (errors[fieldKey]) {
      setErrors(prev => ({ ...prev, [fieldKey]: '' }));
    }
  };

  const validateField = (field: CustomField, value: any): string => {
    // Required validation
    if (field.isRequired) {
      if (value === undefined || value === null || value === '' || 
          (Array.isArray(value) && value.length === 0)) {
        return `${field.fieldName} is required`;
      }
    }

    // Type-specific validation
    switch (field.fieldType) {
      case FieldType.EMAIL:
        if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          return 'Please enter a valid email address';
        }
        break;
      case FieldType.URL:
        if (value && !/^https?:\/\/.+/.test(value)) {
          return 'Please enter a valid URL';
        }
        break;
      case FieldType.PHONE:
        if (value && !/^[\+]?[1-9][\d]{0,15}$/.test(value.replace(/[\s\-\(\)]/g, ''))) {
          return 'Please enter a valid phone number';
        }
        break;
      case FieldType.NUMBER:
      case FieldType.CURRENCY:
      case FieldType.PERCENTAGE:
        if (value && isNaN(Number(value))) {
          return 'Please enter a valid number';
        }
        break;
    }

    return '';
  };

  const handleBlur = (field: CustomField, value: any) => {
    const error = validateField(field, value);
    if (error) {
      setErrors(prev => ({ ...prev, [field.fieldKey]: error }));
    }
  };

  const renderField = (field: CustomField) => {
    const value = formValues[field.fieldKey] || '';
    const error = errors[field.fieldKey];

    const baseInputClasses = `w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
      error ? 'border-red-500' : 'border-gray-300'
    } ${readonly ? 'bg-gray-100 cursor-not-allowed' : ''}`;

    switch (field.fieldType) {
      case FieldType.TEXT:
        return (
          <input
            type="text"
            value={value}
            onChange={(e) => handleInputChange(field.fieldKey, e.target.value)}
            onBlur={() => handleBlur(field, value)}
            placeholder={field.placeholder}
            disabled={readonly}
            className={baseInputClasses}
          />
        );

      case FieldType.TEXTAREA:
        return (
          <textarea
            value={value}
            onChange={(e) => handleInputChange(field.fieldKey, e.target.value)}
            onBlur={() => handleBlur(field, value)}
            placeholder={field.placeholder}
            disabled={readonly}
            rows={3}
            className={baseInputClasses}
          />
        );

      case FieldType.NUMBER:
      case FieldType.CURRENCY:
      case FieldType.PERCENTAGE:
        return (
          <input
            type="number"
            value={value}
            onChange={(e) => handleInputChange(field.fieldKey, e.target.value)}
            onBlur={() => handleBlur(field, value)}
            placeholder={field.placeholder}
            disabled={readonly}
            className={baseInputClasses}
            step={field.fieldType === FieldType.CURRENCY ? '0.01' : '1'}
          />
        );

      case FieldType.EMAIL:
        return (
          <input
            type="email"
            value={value}
            onChange={(e) => handleInputChange(field.fieldKey, e.target.value)}
            onBlur={() => handleBlur(field, value)}
            placeholder={field.placeholder}
            disabled={readonly}
            className={baseInputClasses}
          />
        );

      case FieldType.PHONE:
        return (
          <input
            type="tel"
            value={value}
            onChange={(e) => handleInputChange(field.fieldKey, e.target.value)}
            onBlur={() => handleBlur(field, value)}
            placeholder={field.placeholder}
            disabled={readonly}
            className={baseInputClasses}
          />
        );

      case FieldType.URL:
        return (
          <input
            type="url"
            value={value}
            onChange={(e) => handleInputChange(field.fieldKey, e.target.value)}
            onBlur={() => handleBlur(field, value)}
            placeholder={field.placeholder}
            disabled={readonly}
            className={baseInputClasses}
          />
        );

      case FieldType.DATE:
        return (
          <input
            type="date"
            value={value}
            onChange={(e) => handleInputChange(field.fieldKey, e.target.value)}
            onBlur={() => handleBlur(field, value)}
            disabled={readonly}
            className={baseInputClasses}
          />
        );

      case FieldType.DATETIME:
        return (
          <input
            type="datetime-local"
            value={value}
            onChange={(e) => handleInputChange(field.fieldKey, e.target.value)}
            onBlur={() => handleBlur(field, value)}
            disabled={readonly}
            className={baseInputClasses}
          />
        );

      case FieldType.PASSWORD:
        return (
          <input
            type="password"
            value={value}
            onChange={(e) => handleInputChange(field.fieldKey, e.target.value)}
            onBlur={() => handleBlur(field, value)}
            placeholder={field.placeholder}
            disabled={readonly}
            className={baseInputClasses}
          />
        );

      case FieldType.BOOLEAN:
        return (
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={Boolean(value)}
              onChange={(e) => handleInputChange(field.fieldKey, e.target.checked)}
              disabled={readonly}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">
              {field.placeholder || `Enable ${field.fieldName}`}
            </span>
          </label>
        );

      case FieldType.DROPDOWN:
        return (
          <select
            value={value}
            onChange={(e) => handleInputChange(field.fieldKey, e.target.value)}
            onBlur={() => handleBlur(field, value)}
            disabled={readonly}
            className={baseInputClasses}
          >
            <option value="">{field.placeholder || 'Select an option'}</option>
            {field.dropdownOptions?.map((option, index) => (
              <option key={index} value={option}>
                {option}
              </option>
            ))}
          </select>
        );

      case FieldType.MULTI_SELECT:
        return (
          <div className="space-y-2">
            {field.dropdownOptions?.map((option, index) => {
              const isSelected = Array.isArray(value) && value.includes(option);
              return (
                <label key={index} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={(e) => {
                      const currentValues = Array.isArray(value) ? value : [];
                      let newValues;
                      if (e.target.checked) {
                        newValues = [...currentValues, option];
                      } else {
                        newValues = currentValues.filter(v => v !== option);
                      }
                      handleInputChange(field.fieldKey, newValues);
                    }}
                    disabled={readonly}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{option}</span>
                </label>
              );
            })}
          </div>
        );

      case FieldType.RADIO:
        return (
          <div className="space-y-2">
            {field.dropdownOptions?.map((option, index) => (
              <label key={index} className="flex items-center space-x-2">
                <input
                  type="radio"
                  name={field.fieldKey}
                  value={option}
                  checked={value === option}
                  onChange={(e) => handleInputChange(field.fieldKey, e.target.value)}
                  disabled={readonly}
                  className="border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">{option}</span>
              </label>
            ))}
          </div>
        );

      case FieldType.FILE:
        return (
          <input
            type="file"
            onChange={(e) => {
              const file = e.target.files?.[0];
              handleInputChange(field.fieldKey, file);
            }}
            disabled={readonly}
            className={baseInputClasses}
            accept="*/*"
          />
        );

      case FieldType.RATING:
        return (
          <div className="flex space-x-1">
            {[1, 2, 3, 4, 5].map((rating) => (
              <button
                key={rating}
                type="button"
                onClick={() => !readonly && handleInputChange(field.fieldKey, rating)}
                disabled={readonly}
                className={`w-8 h-8 rounded-full border-2 transition-colors ${
                  rating <= (value || 0)
                    ? 'bg-yellow-400 border-yellow-400 text-white'
                    : 'bg-white border-gray-300 text-gray-400 hover:border-yellow-400'
                } ${readonly ? 'cursor-not-allowed' : 'cursor-pointer'}`}
              >
                ★
              </button>
            ))}
          </div>
        );

      default:
        return (
          <input
            type="text"
            value={value}
            onChange={(e) => handleInputChange(field.fieldKey, e.target.value)}
            onBlur={() => handleBlur(field, value)}
            placeholder={field.placeholder}
            disabled={readonly}
            className={baseInputClasses}
          />
        );
    }
  };

  const groupFieldsByGroup = () => {
    const groups: Record<string, CustomField[]> = {};
    customFields.forEach((field) => {
      const group = field.fieldGroup || 'General';
      if (!groups[group]) {
        groups[group] = [];
      }
      groups[group].push(field);
    });

    // Sort fields within each group by display order
    Object.keys(groups).forEach((group) => {
      groups[group].sort((a, b) => a.displayOrder - b.displayOrder);
    });

    return groups;
  };

  if (valuesLoading) {
    return (
      <div className={`flex items-center justify-center p-8 ${className}`}>
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2 text-gray-600">Loading custom fields...</span>
      </div>
    );
  }

  const groupedFields = groupFieldsByGroup();

  return (
    <div className={`space-y-6 ${className}`}>
      {Object.entries(groupedFields).map(([groupName, fields]) => (
        <div key={groupName} className="space-y-4">
          {Object.keys(groupedFields).length > 1 && (
            <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">
              {groupName}
            </h3>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {fields.map((field) => (
              <div key={field.id} className={`space-y-2 ${field.isVisible ? '' : 'hidden'}`}>
                <label className="block text-sm font-medium text-gray-700">
                  {field.fieldName}
                  {field.isRequired && <span className="text-red-500 ml-1">*</span>}
                </label>
                
                {renderField(field)}
                
                {errors[field.fieldKey] && (
                  <p className="text-sm text-red-600">{errors[field.fieldKey]}</p>
                )}
                
                {field.helpText && (
                  <p className="text-sm text-gray-500">{field.helpText}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
      
      {customFields.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No custom fields defined for {entityType}.
        </div>
      )}
    </div>
  );
};

export default DynamicFormRenderer;
