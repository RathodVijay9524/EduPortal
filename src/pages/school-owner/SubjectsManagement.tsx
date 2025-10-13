import React, { useState } from 'react';
import { Plus, Search, Edit, Trash2, BookOpen } from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Badge from '../../components/common/Badge';

const SubjectsManagement: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const subjects = [
    { id: 1, name: 'Mathematics', code: 'MATH101', class: 'Grade 10-A', teacher: 'Mr. Sharma', totalMarks: 100 },
    { id: 2, name: 'Physics', code: 'PHY102', class: 'Grade 10-A', teacher: 'Ms. Patel', totalMarks: 100 },
    { id: 3, name: 'English', code: 'ENG103', class: 'Grade 10-A', teacher: 'Mr. Kumar', totalMarks: 100 },
    { id: 4, name: 'Chemistry', code: 'CHEM104', class: 'Grade 10-B', teacher: 'Dr. Singh', totalMarks: 100 },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Subjects Management</h1>
          <p className="text-gray-600 mt-1">Manage all subjects in your school</p>
        </div>
        <Button icon={<Plus className="w-5 h-5" />}>
          Add Subject
        </Button>
      </div>

      <Card>
        <div className="mb-6">
          <Input
            placeholder="Search subjects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon={<Search className="w-5 h-5 text-gray-400" />}
          />
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Code</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Class</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Teacher</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Marks</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {subjects.map((subject) => (
                <tr key={subject.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                          <BookOpen className="h-5 w-5 text-blue-600" />
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{subject.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{subject.code}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{subject.class}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{subject.teacher}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{subject.totalMarks}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900">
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

export default SubjectsManagement;



