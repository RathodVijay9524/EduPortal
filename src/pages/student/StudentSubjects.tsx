import React from 'react';
import { BookOpen, User, Clock, BarChart3 } from 'lucide-react';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';

const StudentSubjects: React.FC = () => {
  const subjects = [
    {
      id: 1,
      name: 'Mathematics',
      code: 'MATH101',
      teacher: 'Mr. Sharma',
      schedule: 'Mon, Wed, Fri - 9:00 AM',
      credits: 4,
      currentGrade: 'A',
      averageScore: 87,
      assignments: 5,
      completedAssignments: 4,
      upcomingExams: 2
    },
    {
      id: 2,
      name: 'Physics',
      code: 'PHY102',
      teacher: 'Ms. Patel',
      schedule: 'Mon, Wed, Fri - 10:15 AM',
      credits: 4,
      currentGrade: 'B+',
      averageScore: 82,
      assignments: 3,
      completedAssignments: 3,
      upcomingExams: 1
    },
    {
      id: 3,
      name: 'English',
      code: 'ENG103',
      teacher: 'Mr. Kumar',
      schedule: 'Mon, Wed, Fri - 11:30 AM',
      credits: 3,
      currentGrade: 'A',
      averageScore: 90,
      assignments: 4,
      completedAssignments: 4,
      upcomingExams: 1
    },
    {
      id: 4,
      name: 'Chemistry',
      code: 'CHEM104',
      teacher: 'Dr. Singh',
      schedule: 'Mon, Wed, Fri - 2:00 PM',
      credits: 4,
      currentGrade: 'A-',
      averageScore: 85,
      assignments: 6,
      completedAssignments: 5,
      upcomingExams: 2
    },
    {
      id: 5,
      name: 'Biology',
      code: 'BIO105',
      teacher: 'Dr. Gupta',
      schedule: 'Tue, Thu - 9:00 AM',
      credits: 3,
      currentGrade: 'B+',
      averageScore: 80,
      assignments: 3,
      completedAssignments: 2,
      upcomingExams: 1
    },
    {
      id: 6,
      name: 'Computer Science',
      code: 'CS106',
      teacher: 'Mr. Joshi',
      schedule: 'Fri - 2:00 PM',
      credits: 2,
      currentGrade: 'A+',
      averageScore: 95,
      assignments: 2,
      completedAssignments: 2,
      upcomingExams: 1
    }
  ];

  const getGradeBadge = (grade: string) => {
    switch (grade) {
      case 'A+':
      case 'A':
        return <Badge variant="success">{grade}</Badge>;
      case 'A-':
      case 'B+':
        return <Badge variant="info">{grade}</Badge>;
      case 'B':
      case 'B-':
        return <Badge variant="warning">{grade}</Badge>;
      case 'C+':
      case 'C':
        return <Badge variant="error">{grade}</Badge>;
      default:
        return <Badge variant="default">{grade}</Badge>;
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">My Subjects</h1>
        <p className="text-gray-600 mt-1">View all your subjects and their details</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subjects.map((subject) => (
          <Card key={subject.id} hover>
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <BookOpen className="w-8 h-8 text-blue-600" />
              </div>
              {getGradeBadge(subject.currentGrade)}
            </div>
            
            <h3 className="text-xl font-semibold text-gray-900 mb-2">{subject.name}</h3>
            <p className="text-gray-600 mb-4">{subject.code}</p>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-gray-600">
                <User className="w-4 h-4 mr-2" />
                <span className="text-sm">{subject.teacher}</span>
              </div>
              <div className="flex items-center text-gray-600">
                <Clock className="w-4 h-4 mr-2" />
                <span className="text-sm">{subject.schedule}</span>
              </div>
              <div className="flex items-center text-gray-600">
                <BarChart3 className="w-4 h-4 mr-2" />
                <span className="text-sm">{subject.credits} Credits</span>
              </div>
            </div>

            {/* Progress Stats */}
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-600">Average Score</p>
                  <p className="text-lg font-semibold text-gray-900">{subject.averageScore}%</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600">Assignments</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {subject.completedAssignments}/{subject.assignments}
                  </p>
                </div>
              </div>
              <div className="mt-3">
                <p className="text-xs text-gray-600 mb-1">Assignment Progress</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all"
                    style={{ width: `${(subject.completedAssignments / subject.assignments) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2">
              <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium">
                View Assignments
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-sm font-medium">
                  Grades
                </button>
                <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-sm font-medium">
                  Exams ({subject.upcomingExams})
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default StudentSubjects;



