import React, { useState } from 'react';
import { Plus, Search, Eye, Edit, Trash2 } from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Badge from '../../components/common/Badge';

const SchoolsManagement: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const schools = [
    { id: 1, name: 'ABC International School', owner: 'John Doe', students: 500, teachers: 45, status: 'Active' },
    { id: 2, name: 'XYZ Public School', owner: 'Jane Smith', students: 350, teachers: 32, status: 'Active' },
    { id: 3, name: 'MNO Private Academy', owner: 'Bob Johnson', students: 200, teachers: 20, status: 'Trial' },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Schools Management</h1>
          <p className="text-gray-600 mt-1">Manage all schools on the platform</p>
        </div>
        <Button icon={<Plus className="w-5 h-5" />}>
          Add School
        </Button>
      </div>

      <Card>
        {/* Search */}
        <div className="mb-6">
          <Input
            placeholder="Search schools..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon={<Search className="w-5 h-5 text-gray-400" />}
          />
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">School Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Owner</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Students</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Teachers</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {schools.map((school) => (
                <tr key={school.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-gray-900">{school.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{school.owner}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{school.students}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{school.teachers}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Badge variant={school.status === 'Active' ? 'success' : 'warning'}>
                      {school.status}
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

export default SchoolsManagement;




