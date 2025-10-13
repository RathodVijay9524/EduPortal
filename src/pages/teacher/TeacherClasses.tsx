import React from 'react';
import { Users, BookOpen } from 'lucide-react';
import Card from '../../components/common/Card';

const TeacherClasses: React.FC = () => {
  const classes = [
    { id: 1, name: 'Grade 10-A', subject: 'Mathematics', students: 35, schedule: 'Mon, Wed, Fri - 9:00 AM' },
    { id: 2, name: 'Grade 9-B', subject: 'Mathematics', students: 30, schedule: 'Mon, Wed, Fri - 11:00 AM' },
    { id: 3, name: 'Grade 10-B', subject: 'Mathematics', students: 32, schedule: 'Tue, Thu - 2:00 PM' },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">My Classes</h1>
        <p className="text-gray-600 mt-1">View and manage your assigned classes</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {classes.map((cls) => (
          <Card key={cls.id} hover>
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <BookOpen className="w-8 h-8 text-blue-600" />
              </div>
              <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">View Details</button>
            </div>
            
            <h3 className="text-xl font-semibold text-gray-900 mb-2">{cls.name}</h3>
            <p className="text-gray-600 mb-4">{cls.subject}</p>
            
            <div className="space-y-2">
              <div className="flex items-center text-gray-600">
                <Users className="w-4 h-4 mr-2" />
                <span className="text-sm">{cls.students} Students</span>
              </div>
              <div className="text-sm text-gray-600">
                <span className="font-medium">Schedule:</span> {cls.schedule}
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex space-x-2">
                <button className="flex-1 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 text-sm font-medium">
                  View Students
                </button>
                <button className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-sm font-medium">
                  Attendance
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default TeacherClasses;




