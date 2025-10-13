import React, { useState } from 'react';
import { Search, Eye, Edit, Download, DollarSign } from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Badge from '../../components/common/Badge';

const FeesManagement: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const fees = [
    { id: 1, studentName: 'Alice Johnson', rollNo: '101', class: 'Grade 10-A', feeType: 'Monthly Fee', amount: 5000, dueDate: '2025-10-15', paidAmount: 5000, status: 'Paid' },
    { id: 2, studentName: 'Bob Smith', rollNo: '102', class: 'Grade 10-A', feeType: 'Monthly Fee', amount: 5000, dueDate: '2025-10-15', paidAmount: 2500, status: 'Partial' },
    { id: 3, studentName: 'Charlie Brown', rollNo: '201', class: 'Grade 9-A', feeType: 'Monthly Fee', amount: 4500, dueDate: '2025-10-10', paidAmount: 0, status: 'Overdue' },
    { id: 4, studentName: 'Diana Prince', rollNo: '202', class: 'Grade 9-A', feeType: 'Monthly Fee', amount: 4500, dueDate: '2025-10-20', paidAmount: 0, status: 'Pending' },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Paid':
        return <Badge variant="success">Paid</Badge>;
      case 'Partial':
        return <Badge variant="warning">Partial</Badge>;
      case 'Pending':
        return <Badge variant="info">Pending</Badge>;
      case 'Overdue':
        return <Badge variant="error">Overdue</Badge>;
      default:
        return <Badge variant="default">{status}</Badge>;
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Fees Management</h1>
          <p className="text-gray-600 mt-1">Track and manage student fee payments</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" icon={<Download className="w-5 h-5" />}>
            Export Report
          </Button>
          <Button icon={<DollarSign className="w-5 h-5" />}>
            Generate Fees
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900">₹75,000</p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending Fees</p>
              <p className="text-2xl font-bold text-gray-900">₹12,450</p>
            </div>
            <div className="p-3 bg-yellow-100 rounded-full">
              <DollarSign className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Overdue</p>
              <p className="text-2xl font-bold text-gray-900">₹4,500</p>
            </div>
            <div className="p-3 bg-red-100 rounded-full">
              <DollarSign className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Collection Rate</p>
              <p className="text-2xl font-bold text-gray-900">85%</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Class</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fee Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Due Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Paid</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {fees.map((fee) => (
                <tr key={fee.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{fee.rollNo}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-gray-900">{fee.studentName}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{fee.class}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{fee.feeType}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">₹{fee.amount}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{fee.dueDate}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">₹{fee.paidAmount}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(fee.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900">
                        <Eye className="w-5 h-5" />
                      </button>
                      <button className="text-green-600 hover:text-green-900">
                        <Edit className="w-5 h-5" />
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

export default FeesManagement;



