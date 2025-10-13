import React, { useState } from 'react';
import { Search, Plus, Eye, Edit, Trash2, TrendingUp } from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Badge from '../../components/common/Badge';

const TeacherGrades: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const grades = [
    { id: 1, studentName: 'Alice Johnson', subject: 'Mathematics', exam: 'Midterm Exam', marksObtained: 85, totalMarks: 100, percentage: 85, grade: 'A', date: '2025-10-10' },
    { id: 2, studentName: 'Bob Smith', subject: 'Mathematics', exam: 'Midterm Exam', marksObtained: 78, totalMarks: 100, percentage: 78, grade: 'B+', date: '2025-10-10' },
    { id: 3, studentName: 'Charlie Brown', subject: 'Mathematics', exam: 'Midterm Exam', marksObtained: 92, totalMarks: 100, percentage: 92, grade: 'A', date: '2025-10-10' },
    { id: 4, studentName: 'Diana Prince', subject: 'Mathematics', exam: 'Midterm Exam', marksObtained: 88, totalMarks: 100, percentage: 88, grade: 'A', date: '2025-10-10' },
  ];

  const getGradeBadge = (grade: string) => {
    switch (grade) {
      case 'A':
      case 'A+':
        return <Badge variant="success">{grade}</Badge>;
      case 'B':
      case 'B+':
        return <Badge variant="info">{grade}</Badge>;
      case 'C':
      case 'C+':
        return <Badge variant="warning">{grade}</Badge>;
      case 'D':
      case 'F':
        return <Badge variant="error">{grade}</Badge>;
      default:
        return <Badge variant="default">{grade}</Badge>;
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Grades Management</h1>
          <p className="text-gray-600 mt-1">Manage and record student grades</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" icon={<TrendingUp className="w-5 h-5" />}>
            Grade Report
          </Button>
          <Button icon={<Plus className="w-5 h-5" />}>
            Add Grade
          </Button>
        </div>
      </div>

      <Card>
        <div className="mb-6">
          <Input
            placeholder="Search students or exams..."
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Exam</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Marks</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Percentage</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Grade</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {grades.map((grade) => (
                <tr key={grade.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-gray-900">{grade.studentName}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{grade.subject}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{grade.exam}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                    {grade.marksObtained}/{grade.totalMarks}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="font-semibold text-gray-900">{grade.percentage}%</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getGradeBadge(grade.grade)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{grade.date}</td>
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

export default TeacherGrades;



