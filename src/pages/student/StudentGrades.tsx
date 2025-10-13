import React from 'react';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';

const StudentGrades: React.FC = () => {
  const grades = [
    { subject: 'Mathematics', midterm: 85, final: 88, assignments: 90, overall: 87, grade: 'A' },
    { subject: 'Physics', midterm: 78, final: 82, assignments: 85, overall: 81, grade: 'B+' },
    { subject: 'English', midterm: 92, final: 90, assignments: 88, overall: 90, grade: 'A' },
    { subject: 'History', midterm: 88, final: 86, assignments: 92, overall: 88, grade: 'A' },
    { subject: 'Chemistry', midterm: 75, final: 79, assignments: 82, overall: 78, grade: 'B' },
  ];

  const getGradeBadgeVariant = (grade: string) => {
    if (grade.startsWith('A')) return 'success';
    if (grade.startsWith('B')) return 'info';
    if (grade.startsWith('C')) return 'warning';
    return 'error';
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">My Grades</h1>
        <p className="text-gray-600 mt-1">View your academic performance</p>
      </div>

      {/* Overall Performance */}
      <Card className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Overall GPA</h2>
            <p className="text-gray-600">Current Academic Year</p>
          </div>
          <div className="text-right">
            <div className="text-5xl font-bold text-blue-600">3.68</div>
            <div className="text-gray-600 mt-1">out of 4.0</div>
          </div>
        </div>
      </Card>

      {/* Subject Grades */}
      <Card>
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Subject-wise Performance</h2>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Midterm</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Final</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Assignments</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Overall</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Grade</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {grades.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-gray-900">{item.subject}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-gray-600">{item.midterm}%</td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-gray-600">{item.final}%</td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-gray-600">{item.assignments}%</td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className="font-semibold text-gray-900">{item.overall}%</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <Badge variant={getGradeBadgeVariant(item.grade)}>
                      {item.grade}
                    </Badge>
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

export default StudentGrades;




