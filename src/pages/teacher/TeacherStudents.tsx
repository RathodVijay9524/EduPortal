import React, { useState } from 'react';
import { Search, Eye, MessageCircle, GraduationCap } from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Badge from '../../components/common/Badge';

const TeacherStudents: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const students = [
    { id: 1, name: 'Alice Johnson', rollNo: '101', class: 'Grade 10-A', attendance: 95, avgGrade: 87, lastActivity: '2 hours ago' },
    { id: 2, name: 'Bob Smith', rollNo: '102', class: 'Grade 10-A', attendance: 88, avgGrade: 82, lastActivity: '1 day ago' },
    { id: 3, name: 'Charlie Brown', rollNo: '201', class: 'Grade 9-A', attendance: 92, avgGrade: 89, lastActivity: '3 hours ago' },
    { id: 4, name: 'Diana Prince', rollNo: '202', class: 'Grade 9-A', attendance: 97, avgGrade: 94, lastActivity: '5 hours ago' },
  ];

  const getAttendanceBadge = (attendance: number) => {
    if (attendance >= 95) return <Badge variant="success">{attendance}%</Badge>;
    if (attendance >= 85) return <Badge variant="info">{attendance}%</Badge>;
    if (attendance >= 75) return <Badge variant="warning">{attendance}%</Badge>;
    return <Badge variant="error">{attendance}%</Badge>;
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Students</h1>
          <p className="text-gray-600 mt-1">View and manage your students</p>
        </div>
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Roll No</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Class</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Attendance</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Avg Grade</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Activity</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {students.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                          <GraduationCap className="h-5 w-5 text-blue-600" />
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{student.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{student.rollNo}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{student.class}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getAttendanceBadge(student.attendance)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="font-semibold text-gray-900">{student.avgGrade}%</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{student.lastActivity}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900">
                        <Eye className="w-5 h-5" />
                      </button>
                      <button className="text-green-600 hover:text-green-900">
                        <MessageCircle className="w-5 h-5" />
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

export default TeacherStudents;



