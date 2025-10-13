import React, { useState } from 'react';
import { Calendar, CheckCircle, XCircle, Clock, TrendingUp } from 'lucide-react';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';

const ParentAttendance: React.FC = () => {
  const [selectedMonth, setSelectedMonth] = useState('2025-10');

  const attendanceData = [
    { date: '2025-10-01', day: 'Monday', status: 'Present', subject: 'Mathematics', teacher: 'Mr. Sharma' },
    { date: '2025-10-02', day: 'Tuesday', status: 'Present', subject: 'Physics', teacher: 'Ms. Patel' },
    { date: '2025-10-03', day: 'Wednesday', status: 'Absent', subject: 'English', teacher: 'Mr. Kumar' },
    { date: '2025-10-04', day: 'Thursday', status: 'Present', subject: 'Chemistry', teacher: 'Dr. Singh' },
    { date: '2025-10-05', day: 'Friday', status: 'Late', subject: 'Biology', teacher: 'Dr. Gupta' },
    { date: '2025-10-06', day: 'Saturday', status: 'Present', subject: 'Mathematics', teacher: 'Mr. Sharma' },
    { date: '2025-10-07', day: 'Sunday', status: 'Weekend', subject: '-', teacher: '-' },
    { date: '2025-10-08', day: 'Monday', status: 'Present', subject: 'Physics', teacher: 'Ms. Patel' },
    { date: '2025-10-09', day: 'Tuesday', status: 'Present', subject: 'English', teacher: 'Mr. Kumar' },
    { date: '2025-10-10', day: 'Wednesday', status: 'Present', subject: 'Chemistry', teacher: 'Dr. Singh' },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Present':
        return <Badge variant="success">Present</Badge>;
      case 'Absent':
        return <Badge variant="error">Absent</Badge>;
      case 'Late':
        return <Badge variant="warning">Late</Badge>;
      case 'Weekend':
        return <Badge variant="default">Weekend</Badge>;
      default:
        return <Badge variant="default">{status}</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Present':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'Absent':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'Late':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      default:
        return <Calendar className="w-5 h-5 text-gray-500" />;
    }
  };

  // Calculate statistics
  const totalDays = attendanceData.filter(d => d.status !== 'Weekend').length;
  const presentDays = attendanceData.filter(d => d.status === 'Present').length;
  const absentDays = attendanceData.filter(d => d.status === 'Absent').length;
  const lateDays = attendanceData.filter(d => d.status === 'Late').length;
  const attendancePercentage = Math.round((presentDays / totalDays) * 100);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Child's Attendance</h1>
        <p className="text-gray-600 mt-1">Monitor your child's attendance record</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Overall Attendance</p>
              <p className="text-3xl font-bold text-gray-900">{attendancePercentage}%</p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Present Days</p>
              <p className="text-3xl font-bold text-gray-900">{presentDays}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Absent Days</p>
              <p className="text-3xl font-bold text-gray-900">{absentDays}</p>
            </div>
            <div className="p-3 bg-red-100 rounded-full">
              <XCircle className="w-8 h-8 text-red-600" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Late Days</p>
              <p className="text-3xl font-bold text-gray-900">{lateDays}</p>
            </div>
            <div className="p-3 bg-yellow-100 rounded-full">
              <Clock className="w-8 h-8 text-yellow-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Month Filter */}
      <Card className="mb-6">
        <div className="flex items-center space-x-4">
          <label className="text-sm font-medium text-gray-700">Filter by Month:</label>
          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="block rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-blue-500"
          />
        </div>
      </Card>

      {/* Attendance Calendar */}
      <Card>
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Attendance Record - Advait Desai</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Day</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Teacher</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {attendanceData.map((record, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{record.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{record.day}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{record.subject}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{record.teacher}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {getStatusIcon(record.status)}
                      <span className="ml-2">{getStatusBadge(record.status)}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Attendance Trends */}
      <Card className="mt-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Attendance Trends</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">{attendancePercentage}%</div>
            <p className="text-sm text-gray-600">This Month</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">92%</div>
            <p className="text-sm text-gray-600">Last Month</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">89%</div>
            <p className="text-sm text-gray-600">Overall Average</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ParentAttendance;



