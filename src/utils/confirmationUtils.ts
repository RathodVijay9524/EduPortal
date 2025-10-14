// Utility functions for common confirmation patterns
// These can be used throughout the app for consistent confirmation dialogs

export const confirmationMessages = {
  delete: (name: string) => `Are you sure you want to delete ${name}? This action will move them to the deleted tab.`,
  permanentDelete: (name: string) => `Are you sure you want to PERMANENTLY DELETE ${name}? This action cannot be undone and will remove all data associated with this user.`,
  restore: (name: string) => `Are you sure you want to restore ${name}? They will be moved back to active status.`,
  activate: (name: string) => `Are you sure you want to activate ${name}? They will be moved to the active tab.`,
  deactivate: (name: string) => `Are you sure you want to deactivate ${name}? They will be moved to the expired tab.`,
  logout: () => 'Are you sure you want to logout? Any unsaved changes will be lost.',
  discard: () => 'Are you sure you want to discard your changes? Any unsaved data will be lost.',
  save: () => 'Do you want to save your changes before continuing?',
  reset: () => 'Are you sure you want to reset this form? All entered data will be lost.',
};

export const confirmationOptions = {
  delete: {
    title: 'Delete Item',
    confirmText: 'Delete',
    cancelText: 'Cancel',
    type: 'danger' as const,
  },
  permanentDelete: {
    title: 'Permanent Delete',
    confirmText: 'Delete Forever',
    cancelText: 'Cancel',
    type: 'danger' as const,
  },
  restore: {
    title: 'Restore Item',
    confirmText: 'Restore',
    cancelText: 'Cancel',
    type: 'success' as const,
  },
  activate: {
    title: 'Activate Item',
    confirmText: 'Activate',
    cancelText: 'Cancel',
    type: 'success' as const,
  },
  deactivate: {
    title: 'Deactivate Item',
    confirmText: 'Deactivate',
    cancelText: 'Cancel',
    type: 'warning' as const,
  },
  logout: {
    title: 'Confirm Logout',
    confirmText: 'Logout',
    cancelText: 'Stay',
    type: 'warning' as const,
  },
  discard: {
    title: 'Discard Changes',
    confirmText: 'Discard',
    cancelText: 'Keep Editing',
    type: 'warning' as const,
  },
  save: {
    title: 'Save Changes',
    confirmText: 'Save',
    cancelText: 'Don\'t Save',
    type: 'info' as const,
  },
  reset: {
    title: 'Reset Form',
    confirmText: 'Reset',
    cancelText: 'Cancel',
    type: 'warning' as const,
  },
};

// Example usage:
// confirm(confirmationMessages.delete(user.name), handleDelete, confirmationOptions.delete);
