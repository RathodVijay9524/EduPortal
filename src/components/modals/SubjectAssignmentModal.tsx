import React, { useEffect, useState } from 'react';
import { X, BookOpen, Check, Loader2 } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import useConfirmation from '../../hooks/useConfirmation';
import { useAppDispatch, useAppSelector } from '../../store';
import { fetchActiveSubjects, fetchSubjectsByClass, type Subject } from '../../store/slices/subjectSlice';
import { assignSubjectsToClass, removeSubjectFromClass } from '../../store/slices/classSlice';

interface SubjectAssignmentModalProps {
  show: boolean;
  classId: number;
  className: string;
  onClose: () => void;
  onSuccess?: () => void;
}

const SubjectAssignmentModal: React.FC<SubjectAssignmentModalProps> = ({
  show,
  classId,
  className,
  onClose,
  onSuccess,
}) => {
  const dispatch = useAppDispatch();
  const { confirm, ConfirmationModal } = useConfirmation();
  const { activeSubjects, classSubjects, loading } = useAppSelector((state) => state.subjects);

  const [selectedSubjects, setSelectedSubjects] = useState<number[]>([]);
  const [loadingAction, setLoadingAction] = useState(false);

  useEffect(() => {
    if (show && classId) {
      // Fetch all active subjects and subjects already assigned to this class
      dispatch(fetchActiveSubjects());
      dispatch(fetchSubjectsByClass(classId));
    }
  }, [show, classId, dispatch]);

  useEffect(() => {
    // Set initially selected subjects (those already assigned to the class)
    if (classSubjects.length > 0) {
      const subjectIds = classSubjects.map((subject) => subject.id);
      setSelectedSubjects(subjectIds);
    } else {
      setSelectedSubjects([]);
    }
  }, [classSubjects]);

  const handleToggleSubject = (subjectId: number) => {
    setSelectedSubjects((prev) =>
      prev.includes(subjectId)
        ? prev.filter((id) => id !== subjectId)
        : [...prev, subjectId]
    );
  };

  const handleAssignSubjects = async () => {
    const currentlyAssigned = classSubjects.map((s) => s.id);
    const toAssign = selectedSubjects.filter((id) => !currentlyAssigned.includes(id));
    const toRemove = currentlyAssigned.filter((id) => !selectedSubjects.includes(id));

    if (toAssign.length === 0 && toRemove.length === 0) {
      toast.error('No changes to save');
      return;
    }

    confirm(
      `Are you sure you want to update subject assignments for ${className}?${
        toAssign.length > 0 ? `\n\n✅ Adding ${toAssign.length} subject(s)` : ''
      }${toRemove.length > 0 ? `\n\n❌ Removing ${toRemove.length} subject(s)` : ''}`,
      async () => {
        try {
          setLoadingAction(true);

          // Remove subjects
          for (const subjectId of toRemove) {
            await dispatch(removeSubjectFromClass({ classId, subjectId })).unwrap();
          }

          // Assign new subjects
          if (toAssign.length > 0) {
            await dispatch(assignSubjectsToClass({ classId, subjectIds: toAssign })).unwrap();
          }

          toast.success(`Subjects updated successfully for ${className}`);
          
          // Refresh the class subjects
          setTimeout(() => {
            dispatch(fetchSubjectsByClass(classId));
            onSuccess?.();
          }, 500);
        } catch (error: any) {
          toast.error(error || 'Failed to update subject assignments');
        } finally {
          setLoadingAction(false);
        }
      },
      {
        title: 'Update Subject Assignments',
        confirmText: 'Save Changes',
        cancelText: 'Cancel',
        type: 'warning',
      }
    );
  };

  if (!show) return null;

  const getSubjectTypeBadge = (type: string) => {
    const types: Record<string, string> = {
      CORE: 'bg-blue-100 text-blue-800 border-blue-200',
      ELECTIVE: 'bg-green-100 text-green-800 border-green-200',
      LANGUAGE: 'bg-purple-100 text-purple-800 border-purple-200',
      SCIENCE: 'bg-cyan-100 text-cyan-800 border-cyan-200',
      ARTS: 'bg-pink-100 text-pink-800 border-pink-200',
      TECHNICAL: 'bg-orange-100 text-orange-800 border-orange-200',
    };
    return types[type] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60] p-4">
        <div className="bg-white rounded-xl shadow-xl max-w-3xl w-full max-h-[90vh] flex flex-col">
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 rounded-t-xl z-10">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                  Assign Subjects
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  Select subjects for <span className="font-medium text-gray-900">{className}</span>
                </p>
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-12">
                <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
                <p className="text-gray-600">Loading subjects...</p>
              </div>
            ) : activeSubjects.length === 0 ? (
              <div className="text-center py-12">
                <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No subjects available</p>
                <p className="text-gray-400 text-sm mt-2">
                  Create subjects first to assign them to classes
                </p>
              </div>
            ) : (
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-sm text-gray-600">
                    {selectedSubjects.length} of {activeSubjects.length} subjects selected
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedSubjects(activeSubjects.map((s) => s.id))}
                      className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Select All
                    </button>
                    <span className="text-gray-300">|</span>
                    <button
                      onClick={() => setSelectedSubjects([])}
                      className="text-sm text-gray-600 hover:text-gray-700 font-medium"
                    >
                      Clear All
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {activeSubjects.map((subject) => {
                    const isSelected = selectedSubjects.includes(subject.id);
                    return (
                      <div
                        key={subject.id}
                        onClick={() => handleToggleSubject(subject.id)}
                        className={`
                          relative p-4 rounded-lg border-2 cursor-pointer transition-all duration-200
                          ${
                            isSelected
                              ? 'border-blue-500 bg-blue-50 shadow-md'
                              : 'border-gray-200 bg-white hover:border-blue-300 hover:bg-gray-50'
                          }
                        `}
                      >
                        {/* Checkbox */}
                        <div className="absolute top-3 right-3">
                          <div
                            className={`
                              w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all duration-200
                              ${
                                isSelected
                                  ? 'border-blue-500 bg-blue-500'
                                  : 'border-gray-300 bg-white'
                              }
                            `}
                          >
                            {isSelected && <Check className="w-4 h-4 text-white" />}
                          </div>
                        </div>

                        {/* Subject Info */}
                        <div className="pr-8">
                          <h3 className="font-semibold text-gray-900 mb-1">
                            {subject.subjectName}
                          </h3>
                          <p className="text-xs text-gray-500 mb-2">
                            Code: {subject.subjectCode}
                          </p>
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`
                                text-xs px-2 py-0.5 rounded-full border font-medium
                                ${getSubjectTypeBadge(subject.type)}
                              `}
                            >
                              {subject.type}
                            </span>
                            {subject.credits && (
                              <span className="text-xs text-gray-600">
                                {subject.credits} Credits
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="sticky bottom-0 bg-gray-50 px-6 py-4 border-t border-gray-200 flex justify-end gap-3 rounded-b-xl">
            <button
              onClick={onClose}
              disabled={loadingAction}
              className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              onClick={handleAssignSubjects}
              disabled={loadingAction || loading}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              {loadingAction ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </div>
      </div>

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
      <ConfirmationModal />
    </>
  );
};

export default SubjectAssignmentModal;

