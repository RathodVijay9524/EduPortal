import React from 'react';
import type { CustomField, FieldType } from '../../store/slices/customFieldSlice';

interface SimpleFormRendererProps {
  fields: CustomField[];
  values: Record<string, any>;
  onChange: (values: Record<string, any>) => void;
  errors: Record<string, string>;
}

const SimpleFormRenderer: React.FC<SimpleFormRendererProps> = ({
  fields,
  values,
  onChange,
  errors
}) => {
  // Debug logging
  console.log('🔍 SimpleFormRenderer: Received fields:', fields.map(f => ({ id: f.id, name: f.fieldName, active: f.active, visible: f.visible })));
  
  // Filter only active fields (ignore visibility due to backend visible field not working)
  const visibleFields = fields.filter(field => field.active);
  
  console.log('🔍 SimpleFormRenderer: Visible fields after filtering:', visibleFields.map(f => ({ id: f.id, name: f.fieldName, active: f.active })));

  const handleFieldChange = (fieldKey: string, value: any) => {
    onChange({
      ...values,
      [fieldKey]: value
    });
  };

  const renderField = (field: CustomField) => {
    const fieldValue = values[field.fieldKey] || field.defaultValue || '';

    switch (field.fieldType as FieldType) {
      case 'TEXT':
      case 'EMAIL':
      case 'PHONE':
      case 'URL':
        return (
          <div key={field.id}>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {field.fieldName}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <input
              type={field.fieldType === 'EMAIL' ? 'email' : field.fieldType === 'PHONE' ? 'tel' : field.fieldType === 'URL' ? 'url' : 'text'}
              value={fieldValue}
              onChange={(e) => handleFieldChange(field.fieldKey, e.target.value)}
              placeholder={field.placeholder || `Enter ${field.fieldName.toLowerCase()}`}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors[field.fieldKey] ? 'border-red-300' : 'border-gray-300'
              }`}
              required={field.required}
            />
            {field.helpText && (
              <p className="text-xs text-gray-500 mt-1">{field.helpText}</p>
            )}
            {errors[field.fieldKey] && (
              <p className="text-red-500 text-xs mt-1">{errors[field.fieldKey]}</p>
            )}
          </div>
        );

      case 'TEXTAREA':
        return (
          <div key={field.id}>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {field.fieldName}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <textarea
              value={fieldValue}
              onChange={(e) => handleFieldChange(field.fieldKey, e.target.value)}
              placeholder={field.placeholder || `Enter ${field.fieldName.toLowerCase()}`}
              rows={3}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors[field.fieldKey] ? 'border-red-300' : 'border-gray-300'
              }`}
              required={field.required}
            />
            {field.helpText && (
              <p className="text-xs text-gray-500 mt-1">{field.helpText}</p>
            )}
            {errors[field.fieldKey] && (
              <p className="text-red-500 text-xs mt-1">{errors[field.fieldKey]}</p>
            )}
          </div>
        );

      case 'NUMBER':
        return (
          <div key={field.id}>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {field.fieldName}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <input
              type="number"
              value={fieldValue}
              onChange={(e) => handleFieldChange(field.fieldKey, e.target.value)}
              placeholder={field.placeholder || `Enter ${field.fieldName.toLowerCase()}`}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors[field.fieldKey] ? 'border-red-300' : 'border-gray-300'
              }`}
              required={field.required}
            />
            {field.helpText && (
              <p className="text-xs text-gray-500 mt-1">{field.helpText}</p>
            )}
            {errors[field.fieldKey] && (
              <p className="text-red-500 text-xs mt-1">{errors[field.fieldKey]}</p>
            )}
          </div>
        );

      case 'DATE':
        return (
          <div key={field.id}>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {field.fieldName}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <input
              type="date"
              value={fieldValue}
              onChange={(e) => handleFieldChange(field.fieldKey, e.target.value)}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors[field.fieldKey] ? 'border-red-300' : 'border-gray-300'
              }`}
              required={field.required}
            />
            {field.helpText && (
              <p className="text-xs text-gray-500 mt-1">{field.helpText}</p>
            )}
            {errors[field.fieldKey] && (
              <p className="text-red-500 text-xs mt-1">{errors[field.fieldKey]}</p>
            )}
          </div>
        );

      case 'DROPDOWN':
        const dropdownOptions = field.dropdownOptions || [];
        return (
          <div key={field.id}>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {field.fieldName}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <select
              value={fieldValue}
              onChange={(e) => handleFieldChange(field.fieldKey, e.target.value)}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors[field.fieldKey] ? 'border-red-300' : 'border-gray-300'
              }`}
              required={field.required}
            >
              <option value="">Select {field.fieldName.toLowerCase()}</option>
              {dropdownOptions.map((option, index) => (
                <option key={index} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {field.helpText && (
              <p className="text-xs text-gray-500 mt-1">{field.helpText}</p>
            )}
            {errors[field.fieldKey] && (
              <p className="text-red-500 text-xs mt-1">{errors[field.fieldKey]}</p>
            )}
          </div>
        );

      case 'BOOLEAN':
        return (
          <div key={field.id} className="flex items-center">
            <input
              type="checkbox"
              id={field.fieldKey}
              checked={Boolean(fieldValue)}
              onChange={(e) => handleFieldChange(field.fieldKey, e.target.checked)}
              className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
            />
            <label htmlFor={field.fieldKey} className="ml-2 text-sm font-medium text-gray-700">
              {field.fieldName}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            {field.helpText && (
              <p className="text-xs text-gray-500 mt-1 ml-6">{field.helpText}</p>
            )}
            {errors[field.fieldKey] && (
              <p className="text-red-500 text-xs mt-1">{errors[field.fieldKey]}</p>
            )}
          </div>
        );

      default:
        return (
          <div key={field.id}>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {field.fieldName}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <input
              type="text"
              value={fieldValue}
              onChange={(e) => handleFieldChange(field.fieldKey, e.target.value)}
              placeholder={field.placeholder || `Enter ${field.fieldName.toLowerCase()}`}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors[field.fieldKey] ? 'border-red-300' : 'border-gray-300'
              }`}
              required={field.required}
            />
            {field.helpText && (
              <p className="text-xs text-gray-500 mt-1">{field.helpText}</p>
            )}
            {errors[field.fieldKey] && (
              <p className="text-red-500 text-xs mt-1">{errors[field.fieldKey]}</p>
            )}
          </div>
        );
    }
  };

  if (visibleFields.length === 0) {
    return (
      <div className="text-gray-500 text-sm">
        No additional fields available.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {visibleFields.length === 0 && (
        <div className="text-gray-500 text-sm">
          No active custom fields available. Total fields received: {fields.length}
        </div>
      )}
      {visibleFields.map(renderField)}
    </div>
  );
};

export default SimpleFormRenderer;
