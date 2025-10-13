import React, { useState } from 'react';
import { Download, Eye, BarChart3, TrendingUp, Users, Calendar } from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';

const ReportsManagement: React.FC = () => {
  const [selectedReport, setSelectedReport] = useState('');

  const reportTypes = [
    {
      id: 'student-performance',
      title: 'Student Performance Report',
      description: 'Academic performance analysis for all students',
      icon: <BarChart3 className="w-8 h-8" />,
      color: 'blue'
    },
    {
      id: 'attendance-report',
      title: 'Attendance Report',
      description: 'Daily, monthly, and yearly attendance statistics',
      icon: <Calendar className="w-8 h-8" />,
      color: 'green'
    },
    {
      id: 'fee-collection',
      title: 'Fee Collection Report',
      description: 'Fee payment status and collection analytics',
      icon: <TrendingUp className="w-8 h-8" />,
      color: 'purple'
    },
    {
      id: 'teacher-performance',
      title: 'Teacher Performance Report',
      description: 'Teaching effectiveness and student feedback',
      icon: <Users className="w-8 h-8" />,
      color: 'orange'
    },
    {
      id: 'class-statistics',
      title: 'Class Statistics Report',
      description: 'Class-wise performance and enrollment data',
      icon: <BarChart3 className="w-8 h-8" />,
      color: 'indigo'
    },
    {
      id: 'exam-results',
      title: 'Exam Results Report',
      description: 'Comprehensive exam performance analysis',
      icon: <TrendingUp className="w-8 h-8" />,
      color: 'red'
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap: Record<string, string> = {
      blue: 'bg-blue-100 text-blue-600',
      green: 'bg-green-100 text-green-600',
      purple: 'bg-purple-100 text-purple-600',
      orange: 'bg-orange-100 text-orange-600',
      indigo: 'bg-indigo-100 text-indigo-600',
      red: 'bg-red-100 text-red-600',
    };
    return colorMap[color] || 'bg-gray-100 text-gray-600';
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-600 mt-1">Generate comprehensive reports for your school</p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Reports</p>
              <p className="text-2xl font-bold text-gray-900">24</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <BarChart3 className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">This Month</p>
              <p className="text-2xl font-bold text-gray-900">8</p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-gray-900">3</p>
            </div>
            <div className="p-3 bg-yellow-100 rounded-full">
              <Calendar className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Downloaded</p>
              <p className="text-2xl font-bold text-gray-900">156</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <Download className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Report Types */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reportTypes.map((report) => (
          <Card key={report.id} hover>
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-lg ${getColorClasses(report.color)}`}>
                {report.icon}
              </div>
              <div className="flex space-x-2">
                <button className="text-gray-400 hover:text-gray-600">
                  <Eye className="w-5 h-5" />
                </button>
                <button className="text-gray-400 hover:text-gray-600">
                  <Download className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{report.title}</h3>
            <p className="text-gray-600 mb-4">{report.description}</p>
            
            <div className="flex space-x-2">
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => setSelectedReport(report.id)}
              >
                Generate
              </Button>
              <Button size="sm" variant="outline">
                Preview
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Recent Reports */}
      <Card className="mt-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Reports</h2>
        <div className="space-y-4">
          {[
            { name: 'Monthly Attendance Report - October 2025', date: '2025-10-12', type: 'PDF', size: '2.4 MB' },
            { name: 'Student Performance Analysis - Q3 2025', date: '2025-10-10', type: 'PDF', size: '1.8 MB' },
            { name: 'Fee Collection Summary - September 2025', date: '2025-10-08', type: 'Excel', size: '856 KB' },
            { name: 'Teacher Performance Report - Q3 2025', date: '2025-10-05', type: 'PDF', size: '3.2 MB' },
          ].map((report, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex-1">
                <p className="font-medium text-gray-900">{report.name}</p>
                <p className="text-sm text-gray-600">{report.date} • {report.type} • {report.size}</p>
              </div>
              <div className="flex space-x-2">
                <Button size="sm" variant="outline">
                  <Eye className="w-4 h-4 mr-1" />
                  View
                </Button>
                <Button size="sm" variant="outline">
                  <Download className="w-4 h-4 mr-1" />
                  Download
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default ReportsManagement;



