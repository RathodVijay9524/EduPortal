import React, { useState } from 'react';
import { Plus, Search, Eye, Edit, Trash2 } from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';

const ClassesManagement: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const classes = [
    { id: 1, name: 'Grade 10-A', section: 'A', grade: 10, students: 35, teacher: 'Dr. Sarah Wilson' },
    { id: 2, name: 'Grade 10-B', section: 'B', grade: 10, students: 32, teacher: 'Mr. James Miller' },
    { id: 3, name: 'Grade 9-A', section: 'A', grade: 9, students: 38, teacher: 'Ms. Emily Davis' },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Classes Management</h1>
          <p className="text-gray-600 mt-1">Manage all classes in your school</p>
        </div>
        <Button icon={<Plus className="w-5 h-5" />}>
          Add Class
        </Button>
      </div>

      <Card>
        <div className="mb-6">
          <Input
            placeholder="Search classes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon={<Search className="w-5 h-5 text-gray-400" />}
          />
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Class Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Grade</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Section</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Students</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Class Teacher</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {classes.map((cls) => (
                <tr key={cls.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-gray-900">{cls.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{cls.grade}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{cls.section}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{cls.students}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{cls.teacher}</td>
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

export default ClassesManagement;




