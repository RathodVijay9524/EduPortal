import React, { useState } from 'react';
import { Plus, Search, Eye, Edit, Trash2, Calendar } from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Badge from '../../components/common/Badge';

const AssignmentsManagement: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const assignments = [
    { id: 1, title: 'Math Homework - Chapter 5', subject: 'Mathematics', class: 'Grade 10-A', teacher: 'Mr. Sharma', dueDate: '2025-10-15', submissions: 15, total: 35, status: 'Active' },
    { id: 2, title: 'Physics Lab Report', subject: 'Physics', class: 'Grade 10-A', teacher: 'Ms. Patel', dueDate: '2025-10-18', submissions: 12, total: 30, status: 'Active' },
    { id: 3, title: 'English Essay', subject: 'English', class: 'Grade 10-B', teacher: 'Mr. Kumar', dueDate: '2025-10-12', submissions: 28, total: 32, status: 'Closed' },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge variant="success">Active</Badge>;
      case 'Closed':
        return <Badge variant="default">Closed</Badge>;
      case 'Graded':
        return <Badge variant="info">Graded</Badge>;
      default:
        return <Badge variant="default">{status}</Badge>;
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Assignments Management</h1>
          <p className="text-gray-600 mt-1">View and manage all assignments across the school</p>
        </div>
        <Button icon={<Plus className="w-5 h-5" />}>
          Create Assignment
        </Button>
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

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Assignment</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Class</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Teacher</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Due Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Submissions</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {assignments.map((assignment) => (
                <tr key={assignment.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{assignment.title}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{assignment.subject}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{assignment.class}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{assignment.teacher}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 text-gray-400 mr-1" />
                      {assignment.dueDate}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                    {assignment.submissions}/{assignment.total}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(assignment.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900">
                        <Eye className="w-5 h-5" />
                      </button>
                      <button className="text-green-600 hover:text-green-900">
                        <Edit className="w-5 h-5" />
                      </button>
                      <button className="text-red-600 hover:text-red-900">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default AssignmentsManagement;



