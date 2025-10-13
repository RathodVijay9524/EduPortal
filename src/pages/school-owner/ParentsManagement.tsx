import React, { useState } from 'react';
import { Plus, Search, Eye, Edit, Trash2, Users } from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Badge from '../../components/common/Badge';

const ParentsManagement: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const parents = [
    { id: 1, name: 'Mrs. Priya Patel', email: 'priya@example.com', phone: '+91 98765 43210', children: 'Advait Desai', status: 'Active' },
    { id: 2, name: 'Mr. Rajesh Kumar', email: 'rajesh@example.com', phone: '+91 98765 43211', children: 'Rahul Kumar', status: 'Active' },
    { id: 3, name: 'Mrs. Sunita Sharma', email: 'sunita@example.com', phone: '+91 98765 43212', children: 'Priya Sharma', status: 'Active' },
    { id: 4, name: 'Mr. Amit Singh', email: 'amit@example.com', phone: '+91 98765 43213', children: 'Arjun Singh', status: 'Active' },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Parents Management</h1>
          <p className="text-gray-600 mt-1">Manage parent information and communication</p>
        </div>
        <Button icon={<Plus className="w-5 h-5" />}>
          Add Parent
        </Button>
      </div>

      <Card>
        <div className="mb-6">
          <Input
            placeholder="Search parents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon={<Search className="w-5 h-5 text-gray-400" />}
          />
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Parent Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Children</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {parents.map((parent) => (
                <tr key={parent.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                          <Users className="h-5 w-5 text-purple-600" />
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{parent.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{parent.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{parent.phone}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{parent.children}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Badge variant="success">{parent.status}</Badge>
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

export default ParentsManagement;



