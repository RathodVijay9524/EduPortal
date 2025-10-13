import React, { useState } from 'react';
import { Search, Eye, Clock, CheckCircle } from 'lucide-react';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';

const ParentAssignments: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const assignments = [
    {
      id: 1,
      title: 'Math Homework - Chapter 5',
      subject: 'Mathematics',
      student: 'Advait Desai',
      dueDate: '2025-10-20',
      status: 'Pending',
      submittedDate: null,
      grade: null,
      teacher: 'Mr. Sharma',
      description: 'Solve problems from Chapter 5: Quadratic Equations'
    },
    {
      id: 2,
      title: 'Physics Lab Report',
      subject: 'Physics',
      student: 'Advait Desai',
      dueDate: '2025-10-18',
      status: 'Submitted',
      submittedDate: '2025-10-17',
      grade: 88,
      teacher: 'Ms. Patel',
      description: 'Complete lab report for Simple Pendulum experiment'
    },
    {
      id: 3,
      title: 'English Essay',
      subject: 'English',
      student: 'Advait Desai',
      dueDate: '2025-10-15',
      status: 'Graded',
      submittedDate: '2025-10-14',
      grade: 92,
      teacher: 'Mr. Kumar',
      description: 'Write an essay on "The Importance of Education"'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Graded':
        return <Badge variant="success">Graded</Badge>;
      case 'Submitted':
        return <Badge variant="info">Submitted</Badge>;
      case 'Pending':
        return <Badge variant="warning">Pending</Badge>;
      case 'Overdue':
        return <Badge variant="error">Overdue</Badge>;
      default:
        return <Badge variant="default">{status}</Badge>;
    }
  };

  const getGradeBadge = (grade: number | null) => {
    if (grade === null) return null;
    if (grade >= 90) return <Badge variant="success">{grade}%</Badge>;
    if (grade >= 80) return <Badge variant="info">{grade}%</Badge>;
    if (grade >= 70) return <Badge variant="warning">{grade}%</Badge>;
    return <Badge variant="error">{grade}%</Badge>;
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Child's Assignments</h1>
        <p className="text-gray-600 mt-1">Monitor your child's assignment progress and grades</p>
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
                  <p className="text-gray-600 mb-2">{assignment.description}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span><strong>Student:</strong> {assignment.student}</span>
                    <span><strong>Subject:</strong> {assignment.subject}</span>
                    <span><strong>Teacher:</strong> {assignment.teacher}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  {getStatusBadge(assignment.status)}
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="w-4 h-4 mr-1" />
                    Due: {assignment.dueDate}
                  </div>
                </div>
              </div>

              {assignment.submittedDate && (
                <div className="flex items-center text-sm text-gray-600 mb-3">
                  <CheckCircle className="w-4 h-4 mr-1 text-green-500" />
                  Submitted on: {assignment.submittedDate}
                </div>
              )}

              {assignment.grade !== null && (
                <div className="bg-white rounded-lg p-4 mb-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Grade Received</p>
                      <div className="flex items-center mt-1">
                        {getGradeBadge(assignment.grade)}
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      View Feedback
                    </Button>
                  </div>
                </div>
              )}

              <div className="flex space-x-3">
                <Button size="sm" icon={<Eye className="w-4 h-4" />}>
                  View Details
                </Button>
                {assignment.status === 'Pending' && (
                  <Button size="sm" variant="outline">
                    Remind Child
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Assignments</p>
              <p className="text-2xl font-bold text-gray-900">{assignments.length}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <CheckCircle className="w-8 h-8 text-blue-600" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Completed</p>
              <p className="text-2xl font-bold text-gray-900">
                {assignments.filter(a => a.status === 'Graded' || a.status === 'Submitted').length}
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-gray-900">
                {assignments.filter(a => a.status === 'Pending').length}
              </p>
            </div>
            <div className="p-3 bg-yellow-100 rounded-full">
              <Clock className="w-8 h-8 text-yellow-600" />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ParentAssignments;



