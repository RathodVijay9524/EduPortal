import React from 'react';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import { TrendingUp, TrendingDown } from 'lucide-react';

const ChildProgress: React.FC = () => {
  const subjects = [
    { name: 'Mathematics', current: 87, previous: 82, trend: 'up' },
    { name: 'Physics', current: 81, previous: 78, trend: 'up' },
    { name: 'English', current: 90, previous: 92, trend: 'down' },
    { name: 'History', current: 88, previous: 88, trend: 'stable' },
    { name: 'Chemistry', current: 78, previous: 75, trend: 'up' },
  ];

  const attendance = {
    present: 92,
    absent: 5,
    late: 3,
    total: 100,
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Child Progress</h1>
        <p className="text-gray-600 mt-1">Detailed academic progress tracking</p>
      </div>

      {/* Student Info */}
      <Card className="mb-6">
        <div className="flex items-center">
          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-2xl">
            A
          </div>
          <div className="ml-4">
            <h2 className="text-2xl font-bold text-gray-900">Alice Johnson</h2>
            <p className="text-gray-600">Grade 10-A • Roll No: 101</p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Academic Performance */}
        <Card className="lg:col-span-2">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Academic Performance</h2>
          <div className="space-y-4">
            {subjects.map((subject, index) => (
              <div key={index} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">{subject.name}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-gray-900">{subject.current}%</span>
                    {subject.trend === 'up' && (
                      <TrendingUp className="w-5 h-5 text-green-500" />
                    )}
                    {subject.trend === 'down' && (
                      <TrendingDown className="w-5 h-5 text-red-500" />
                    )}
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Previous: {subject.previous}%</span>
                  <span className={`font-medium ${
                    subject.trend === 'up' ? 'text-green-600' : 
                    subject.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                  }`}>
                    {subject.trend === 'up' && `+${subject.current - subject.previous}%`}
                    {subject.trend === 'down' && `${subject.current - subject.previous}%`}
                    {subject.trend === 'stable' && 'No change'}
                  </span>
                </div>
                <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all"
                    style={{ width: `${subject.current}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Attendance & Stats */}
        <Card>
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Attendance Summary</h2>
          <div className="space-y-4">
            <div className="text-center p-6 bg-green-50 rounded-lg">
              <div className="text-4xl font-bold text-green-600 mb-2">
                {((attendance.present / attendance.total) * 100).toFixed(1)}%
              </div>
              <div className="text-gray-600">Attendance Rate</div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                <span className="text-gray-700">Present</span>
                <Badge variant="success">{attendance.present} days</Badge>
              </div>
              <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                <span className="text-gray-700">Absent</span>
                <Badge variant="error">{attendance.absent} days</Badge>
              </div>
              <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                <span className="text-gray-700">Late</span>
                <Badge variant="warning">{attendance.late} days</Badge>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ChildProgress;




