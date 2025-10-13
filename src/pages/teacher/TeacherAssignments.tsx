import React, { useState } from 'react';
import { Plus, Search, Eye, Edit, Trash2 } from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Badge from '../../components/common/Badge';

const TeacherAssignments: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const assignments = [
    { id: 1, title: 'Math Assignment - Chapter 5', class: 'Grade 10-A', dueDate: '2025-10-20', submissions: 15, total: 35, status: 'Active' },
    { id: 2, title: 'Physics Lab Report', class: 'Grade 9-B', dueDate: '2025-10-18', submissions: 12, total: 30, status: 'Active' },
    { id: 3, title: 'English Essay', class: 'Grade 10-B', dueDate: '2025-10-15', submissions: 28, total: 32, status: 'Closed' },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Assignments</h1>
          <p className="text-gray-600 mt-1">Manage assignments and submissions</p>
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Class</th>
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
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{assignment.class}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{assignment.dueDate}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                    {assignment.submissions}/{assignment.total}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Badge variant={assignment.status === 'Active' ? 'success' : 'default'}>
                      {assignment.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900"><Eye className="w-5 h-5" /></button>
                      <button className="text-green-600 hover:text-green-900"><Edit className="w-5 h-5" /></button>
                      <button className="text-red-600 hover:text-red-900"><Trash2 className="w-5 h-5" /></button>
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

export default TeacherAssignments;




