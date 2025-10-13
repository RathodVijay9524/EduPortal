import React, { useState } from 'react';
import { Calendar, Search, Eye, Download } from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Badge from '../../components/common/Badge';

const AttendanceManagement: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const attendanceData = [
    { id: 1, studentName: 'Alice Johnson', rollNo: '101', class: 'Grade 10-A', status: 'Present', date: '2025-10-12' },
    { id: 2, studentName: 'Bob Smith', rollNo: '102', class: 'Grade 10-A', status: 'Absent', date: '2025-10-12' },
    { id: 3, studentName: 'Charlie Brown', rollNo: '201', class: 'Grade 9-A', status: 'Present', date: '2025-10-12' },
    { id: 4, studentName: 'Diana Prince', rollNo: '202', class: 'Grade 9-A', status: 'Late', date: '2025-10-12' },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Present':
        return <Badge variant="success">Present</Badge>;
      case 'Absent':
        return <Badge variant="error">Absent</Badge>;
      case 'Late':
        return <Badge variant="warning">Late</Badge>;
      default:
        return <Badge variant="default">{status}</Badge>;
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Attendance Management</h1>
          <p className="text-gray-600 mt-1">Track and manage student attendance</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" icon={<Download className="w-5 h-5" />}>
            Export Report
          </Button>
          <Button icon={<Calendar className="w-5 h-5" />}>
            Mark Attendance
          </Button>
        </div>
      </div>

      {/* Date Filter */}
      <Card className="mb-6">
        <div className="flex items-center space-x-4">
          <label className="text-sm font-medium text-gray-700">Filter by Date:</label>
          <Input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="max-w-xs"
          />
        </div>
      </Card>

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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {attendanceData.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{record.rollNo}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-gray-900">{record.studentName}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{record.class}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{record.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(record.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button className="text-blue-600 hover:text-blue-900">
                      <Eye className="w-5 h-5" />
                    </button>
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

export default AttendanceManagement;



