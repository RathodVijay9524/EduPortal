import React, { useEffect, useState } from 'react';
import { X, BookOpen, Loader2, Check } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import api from '../../services/api';
import type { Student } from '../../store/slices/studentsSlice';
import useConfirmation from '../../hooks/useConfirmation';

interface SchoolClass {
  id: number;
  className: string;
  section?: string;
  academicYear?: string;
}

interface Subject {
  id: number;
  subjectName: string;
  subjectCode?: string;
}

interface ClassAssignmentModalProps {
  show: boolean;
  onClose: () => void;
  student: Student;
  onSuccess?: () => void;
}

const ClassAssignmentModal: React.FC<ClassAssignmentModalProps> = ({
  show,
  onClose,
  student,
  onSuccess
}) => {
  const [classes, setClasses] = useState<SchoolClass[]>([]);
  const [selectedClassId, setSelectedClassId] = useState<number | null>(null);
  const [classSubjects, setClassSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingSubjects, setLoadingSubjects] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Custom confirmation hook
  const { confirm, ConfirmationModal } = useConfirmation();

  useEffect(() => {
    if (show) {
      fetchClasses();
      // Set current class if student has one
      setSelectedClassId(student.currentClassId || student.class?.id || null);
    }
  }, [show, student.currentClassId, student.class?.id]);

  useEffect(() => {
    if (selectedClassId) {
      fetchSubjectsForClass(selectedClassId);
    } else {
      setClassSubjects([]);
    }
  }, [selectedClassId]);

  const fetchClasses = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/v1/school-classes?page=0&size=100');
      const data = response.data.data || response.data;
      const classList = data.content || data;
      setClasses(classList);
    } catch (error) {
      console.error('Error fetching classes:', error);
      setError('Failed to fetch classes');
    } finally {
      setLoading(false);
    }
  };

  const fetchSubjectsForClass = async (classId: number) => {
    try {
      setLoadingSubjects(true);
      const response = await api.get(`/api/v1/subjects/class/${classId}`);
      setClassSubjects(response.data.data || response.data);
    } catch (error) {
      console.error('Error fetching subjects for class:', error);
      setClassSubjects([]);
    } finally {
      setLoadingSubjects(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedClassId) {
      setError('Please select a class');
      return;
    }

    // Show confirmation dialog before assigning class
    const currentClassName = student.currentClassName || student.class?.className || 'Not assigned';
    const selectedClassName = classes.find(cls => cls.id === selectedClassId)?.className || 'Unknown';
    
    if (currentClassName !== selectedClassName) {
      confirm(
        `Are you sure you want to assign ${student.name} to class "${selectedClassName}"? This will change their current class from "${currentClassName}".`,
        async () => {
          await performClassAssignment();
        },
        {
          title: 'Assign Class',
          confirmText: 'Assign Class',
          cancelText: 'Cancel',
          type: 'info'
        }
      );
    } else {
      // No changes, just close
      onClose();
    }
  };

  const performClassAssignment = async () => {
    try {
      setLoading(true);
      setError(null);

      // Update student with new class using the same structure as Thymeleaf
      const updateData = {
        name: student.name,
        username: student.username,
        email: student.email,
        phoNo: student.phoNo || student.phone || '',
        about: student.about || 'Student',
        currentClassId: selectedClassId,  // Use currentClassId as in Thymeleaf
        parentEmail: student.parentEmail || '',
        parentPhone: student.parentPhone || ''
      };

      const response = await api.put(`/api/v1/workers/${student.id}`, updateData);

      // Check if the response indicates success
      if (response.status === 200 || response.status === 201 || response.data?.message === 'success') {
        toast.success(`Class assigned successfully to ${student.name}`);
        
        // Delay closing the modal so the toast is visible
        setTimeout(() => {
          onSuccess?.();
          onClose();
        }, 1500);
      } else {
        throw new Error(response.data?.message || 'Failed to update class assignment');
      }
    } catch (error: any) {
      console.error('Error updating student class:', error);
      // Only show error if it's not a success message
      const errorMessage = error.response?.data?.message || error.message || 'Failed to update class assignment';
      if (errorMessage.toLowerCase() !== 'success') {
        setError(errorMessage);
        toast.error(`Failed to assign class: ${errorMessage}`);
      } else {
        // Backend returned success in error response
        toast.success(`Class assigned successfully to ${student.name}`);
        setTimeout(() => {
          onSuccess?.();
          onClose();
        }, 1500);
      }
    } finally {
      setLoading(false);
    }
  };

  if (!show) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Assign Class</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-4">
            <p className="text-sm text-gray-600 mb-2">
              <strong>{student.name}</strong> ({student.email})
            </p>
            <p className="text-xs text-gray-500">
              Current class: {student.currentClassName || student.class?.className || 'Not assigned'}
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Class
              </label>
              <select
                value={selectedClassId || ''}
                onChange={(e) => setSelectedClassId(Number(e.target.value) || null)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              >
                <option value="">-- Select a Class --</option>
                {classes.map((cls) => (
                  <option key={cls.id} value={cls.id}>
                    {cls.className} {cls.section && `- ${cls.section}`} 
                    {cls.academicYear && ` (${cls.academicYear})`}
                  </option>
                ))}
              </select>
            </div>

            {selectedClassId && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Subjects in this Class
                </label>
                <div className="bg-gray-50 rounded-lg p-3 max-h-32 overflow-y-auto">
                  {loadingSubjects ? (
                    <div className="flex items-center justify-center py-2">
                      <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                      <span className="ml-2 text-sm text-gray-600">Loading subjects...</span>
                    </div>
                  ) : classSubjects.length > 0 ? (
                    <div className="space-y-2">
                      {classSubjects.map((subject) => (
                        <div
                          key={subject.id}
                          className="flex items-center justify-between p-2 bg-white rounded border"
                        >
                          <div>
                            <p className="text-sm font-medium text-gray-900">
                              {subject.subjectName}
                            </p>
                            {subject.subjectCode && (
                              <p className="text-xs text-gray-500">
                                Code: {subject.subjectCode}
                              </p>
                            )}
                          </div>
                          <Check className="w-4 h-4 text-green-600" />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500 text-center py-2">
                      No subjects found for this class
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-end space-x-3 mt-6 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || !selectedClassId}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin inline mr-2" />
                  Updating...
                </>
              ) : (
                <>
                  <BookOpen className="w-4 h-4 inline mr-2" />
                  Assign Class
                </>
              )}
            </button>
          </div>
        </form>
      </div>
      </div>
      
      {/* Toast Notifications - Outside modal with higher z-index */}
      <Toaster
        position="top-center"
        reverseOrder={false}
        gutter={8}
        containerStyle={{
          zIndex: 10000,
        }}
        toastOptions={{
          duration: 5000,
          style: {
            background: '#363636',
            color: '#fff',
            borderRadius: '10px',
            padding: '16px 24px',
            fontSize: '15px',
            fontWeight: '500',
            zIndex: 10000,
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)',
          },
          success: {
            duration: 3000,
            style: {
              background: '#10b981',
              color: '#fff',
              zIndex: 10000,
            },
            iconTheme: {
              primary: '#fff',
              secondary: '#10b981',
            },
          },
          error: {
            duration: 5000,
            style: {
              background: '#ef4444',
              color: '#fff',
              zIndex: 10000,
            },
            iconTheme: {
              primary: '#fff',
              secondary: '#ef4444',
            },
          },
        }}
      />
      
      {/* Custom Confirmation Modal */}
      <ConfirmationModal />
    </>
  );
};

export default ClassAssignmentModal;
