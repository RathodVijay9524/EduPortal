import React, { useState } from 'react';
import { Plus, Search, Eye, Edit, Trash2 } from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Badge from '../../components/common/Badge';

const TeachersManagement: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const teachers = [
    { id: 1, name: 'Dr. Sarah Wilson', subject: 'Mathematics', email: 'sarah@example.com', classes: 5, status: 'Active' },
    { id: 2, name: 'Mr. James Miller', subject: 'English', email: 'james@example.com', classes: 4, status: 'Active' },
    { id: 3, name: 'Ms. Emily Davis', subject: 'Science', email: 'emily@example.com', classes: 6, status: 'Active' },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Teachers Management</h1>
          <p className="text-gray-600 mt-1">Manage all teachers in your school</p>
        </div>
        <Button icon={<Plus className="w-5 h-5" />}>
          Add Teacher
        </Button>
      </div>

      <Card>
        <div className="mb-6">
          <Input
            placeholder="Search teachers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon={<Search className="w-5 h-5 text-gray-400" />}
          />
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Classes</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {teachers.map((teacher) => (
                <tr key={teacher.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-gray-900">{teacher.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{teacher.subject}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{teacher.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{teacher.classes}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Badge variant="success">{teacher.status}</Badge>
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

export default TeachersManagement;




