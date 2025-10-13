import React, { useState } from 'react';
import { Plus, Search, Eye, Edit, Trash2 } from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Badge from '../../components/common/Badge';

const StudentsManagement: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const students = [
    { id: 1, name: 'Alice Johnson', class: 'Grade 10-A', rollNo: '101', email: 'alice@example.com', status: 'Active' },
    { id: 2, name: 'Bob Smith', class: 'Grade 10-B', rollNo: '102', email: 'bob@example.com', status: 'Active' },
    { id: 3, name: 'Charlie Brown', class: 'Grade 9-A', rollNo: '201', email: 'charlie@example.com', status: 'Active' },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Students Management</h1>
          <p className="text-gray-600 mt-1">Manage all students in your school</p>
        </div>
        <Button icon={<Plus className="w-5 h-5" />}>
          Add Student
        </Button>
      </div>

      <Card>
        <div className="mb-6">
          <Input
            placeholder="Search students..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon={<Search className="w-5 h-5 text-gray-400" />}
          />
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Roll No</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Class</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {students.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{student.rollNo}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-gray-900">{student.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{student.class}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{student.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Badge variant="success">{student.status}</Badge>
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

export default StudentsManagement;




