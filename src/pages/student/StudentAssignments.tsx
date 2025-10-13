import React, { useState } from 'react';
import { Search, Upload } from 'lucide-react';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';

const StudentAssignments: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const assignments = [
    { id: 1, title: 'Math Assignment - Chapter 5', subject: 'Mathematics', dueDate: '2025-10-20', status: 'pending', grade: null },
    { id: 2, title: 'Physics Lab Report', subject: 'Physics', dueDate: '2025-10-18', status: 'pending', grade: null },
    { id: 3, title: 'English Essay', subject: 'English', dueDate: '2025-10-10', status: 'graded', grade: 88 },
    { id: 4, title: 'History Project', subject: 'History', dueDate: '2025-10-05', status: 'graded', grade: 92 },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">My Assignments</h1>
        <p className="text-gray-600 mt-1">View and submit your assignments</p>
      </div>

      <Card>
        <div className="mb-6">
          <Input
            placeholder="Search assignments..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon={<Search className="w-5 h-5 text-gray-400" />}
          />
        </div>

        <div className="space-y-4">
          {assignments.map((assignment) => (
            <div key={assignment.id} className="p-6 bg-gray-50 rounded-xl hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{assignment.title}</h3>
                  <p className="text-gray-600">{assignment.subject}</p>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  <Badge variant={
                    assignment.status === 'graded' ? 'success' : 
                    new Date(assignment.dueDate) < new Date() ? 'error' : 'warning'
                  }>
                    {assignment.status === 'graded' ? 'Graded' : 'Pending'}
                  </Badge>
                  <span className="text-sm text-gray-600">Due: {assignment.dueDate}</span>
                </div>
              </div>

              {assignment.status === 'graded' && assignment.grade !== null ? (
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="text-gray-600 mr-2">Grade:</span>
                    <span className="text-2xl font-bold text-green-600">{assignment.grade}%</span>
                  </div>
                  <Button variant="outline" size="sm">View Feedback</Button>
                </div>
              ) : (
                <div className="flex space-x-3">
                  <Button size="sm" icon={<Upload className="w-4 h-4" />}>
                    Submit Assignment
                  </Button>
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default StudentAssignments;




