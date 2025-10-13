import React, { useState } from 'react';
import { Calendar, Clock, BookOpen, CheckCircle, TrendingUp } from 'lucide-react';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';

const ParentExams: React.FC = () => {
  const [activeTab, setActiveTab] = useState('upcoming');

  const upcomingExams = [
    {
      id: 1,
      name: 'Mathematics Midterm',
      subject: 'Mathematics',
      student: 'Advait Desai',
      date: '2025-10-25',
      time: '9:00 AM - 12:00 PM',
      duration: '3 hours',
      totalMarks: 100,
      status: 'Scheduled',
      teacher: 'Mr. Sharma'
    },
    {
      id: 2,
      name: 'Physics Unit Test',
      subject: 'Physics',
      student: 'Advait Desai',
      date: '2025-10-27',
      time: '10:00 AM - 1:00 PM',
      duration: '3 hours',
      totalMarks: 100,
      status: 'Scheduled',
      teacher: 'Ms. Patel'
    },
    {
      id: 3,
      name: 'English Literature',
      subject: 'English',
      student: 'Advait Desai',
      date: '2025-10-30',
      time: '9:00 AM - 11:00 AM',
      duration: '2 hours',
      totalMarks: 100,
      status: 'Scheduled',
      teacher: 'Mr. Kumar'
    }
  ];

  const completedExams = [
    {
      id: 4,
      name: 'Chemistry Lab Exam',
      subject: 'Chemistry',
      student: 'Advait Desai',
      date: '2025-10-10',
      time: '2:00 PM - 4:00 PM',
      duration: '2 hours',
      totalMarks: 100,
      obtainedMarks: 88,
      grade: 'A',
      status: 'Completed',
      teacher: 'Dr. Singh'
    },
    {
      id: 5,
      name: 'Biology Test',
      subject: 'Biology',
      student: 'Advait Desai',
      date: '2025-10-05',
      time: '11:00 AM - 1:00 PM',
      duration: '2 hours',
      totalMarks: 100,
      obtainedMarks: 92,
      grade: 'A+',
      status: 'Completed',
      teacher: 'Dr. Gupta'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Scheduled':
        return <Badge variant="info">Scheduled</Badge>;
      case 'Completed':
        return <Badge variant="success">Completed</Badge>;
      default:
        return <Badge variant="default">{status}</Badge>;
    }
  };

  const getGradeBadge = (grade: string) => {
    switch (grade) {
      case 'A+':
      case 'A':
        return <Badge variant="success">{grade}</Badge>;
      case 'B+':
      case 'B':
        return <Badge variant="info">{grade}</Badge>;
      case 'C+':
      case 'C':
        return <Badge variant="warning">{grade}</Badge>;
      default:
        return <Badge variant="error">{grade}</Badge>;
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Child's Exams</h1>
        <p className="text-gray-600 mt-1">Track your child's exam schedule and results</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Upcoming Exams</p>
              <p className="text-2xl font-bold text-gray-900">{upcomingExams.length}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <Calendar className="w-8 h-8 text-blue-600" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Completed Exams</p>
              <p className="text-2xl font-bold text-gray-900">{completedExams.length}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Average Score</p>
              <p className="text-2xl font-bold text-gray-900">90%</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <TrendingUp className="w-8 h-8 text-purple-600" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Overall Grade</p>
              <p className="text-2xl font-bold text-gray-900">A</p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <BookOpen className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Tab Navigation */}
      <div className="mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('upcoming')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'upcoming'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Upcoming Exams
            </button>
            <button
              onClick={() => setActiveTab('completed')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'completed'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Exam Results
            </button>
          </nav>
        </div>
      </div>

      {/* Upcoming Exams */}
      {activeTab === 'upcoming' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcomingExams.map((exam) => (
            <Card key={exam.id} hover>
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <BookOpen className="w-8 h-8 text-blue-600" />
                </div>
                {getStatusBadge(exam.status)}
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{exam.name}</h3>
              <p className="text-gray-600 mb-4">{exam.subject} - {exam.student}</p>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center text-gray-600">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span className="text-sm">{exam.date}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Clock className="w-4 h-4 mr-2" />
                  <span className="text-sm">{exam.time}</span>
                </div>
                <div className="text-sm text-gray-600">
                  Duration: {exam.duration}
                </div>
                <div className="text-sm text-gray-600">
                  Teacher: {exam.teacher}
                </div>
                <div className="text-sm text-gray-600">
                  Total Marks: {exam.totalMarks}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium">
                  View Details
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Completed Exams */}
      {activeTab === 'completed' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {completedExams.map((exam) => (
            <Card key={exam.id} hover>
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-green-100 rounded-lg">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                {getStatusBadge(exam.status)}
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{exam.name}</h3>
              <p className="text-gray-600 mb-4">{exam.subject} - {exam.student}</p>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center text-gray-600">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span className="text-sm">{exam.date}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Clock className="w-4 h-4 mr-2" />
                  <span className="text-sm">{exam.time}</span>
                </div>
                <div className="text-sm text-gray-600">
                  Teacher: {exam.teacher}
                </div>
              </div>

              {/* Results */}
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">Score:</span>
                  <span className="font-semibold text-gray-900">
                    {exam.obtainedMarks}/{exam.totalMarks}
                  </span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">Percentage:</span>
                  <span className="font-semibold text-gray-900">{exam.obtainedMarks}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Grade:</span>
                  {getGradeBadge(exam.grade)}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <button className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm font-medium">
                  View Detailed Results
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default ParentExams;



