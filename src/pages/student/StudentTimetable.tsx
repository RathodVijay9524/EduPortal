import React from 'react';
import { Clock, MapPin, User } from 'lucide-react';
import Card from '../../components/common/Card';

const StudentTimetable: React.FC = () => {
  const timetable = [
    {
      day: 'Monday',
      classes: [
        { time: '9:00 AM - 10:00 AM', subject: 'Mathematics', teacher: 'Mr. Sharma', room: 'Room 101' },
        { time: '10:15 AM - 11:15 AM', subject: 'Physics', teacher: 'Ms. Patel', room: 'Room 102' },
        { time: '11:30 AM - 12:30 PM', subject: 'English', teacher: 'Mr. Kumar', room: 'Room 103' },
        { time: '2:00 PM - 3:00 PM', subject: 'Chemistry', teacher: 'Dr. Singh', room: 'Room 104' },
      ]
    },
    {
      day: 'Tuesday',
      classes: [
        { time: '9:00 AM - 10:00 AM', subject: 'Biology', teacher: 'Dr. Gupta', room: 'Room 105' },
        { time: '10:15 AM - 11:15 AM', subject: 'History', teacher: 'Mrs. Reddy', room: 'Room 106' },
        { time: '11:30 AM - 12:30 PM', subject: 'Mathematics', teacher: 'Mr. Sharma', room: 'Room 101' },
        { time: '2:00 PM - 3:00 PM', subject: 'Physics', teacher: 'Ms. Patel', room: 'Room 102' },
      ]
    },
    {
      day: 'Wednesday',
      classes: [
        { time: '9:00 AM - 10:00 AM', subject: 'English', teacher: 'Mr. Kumar', room: 'Room 103' },
        { time: '10:15 AM - 11:15 AM', subject: 'Chemistry', teacher: 'Dr. Singh', room: 'Room 104' },
        { time: '11:30 AM - 12:30 PM', subject: 'Mathematics', teacher: 'Mr. Sharma', room: 'Room 101' },
        { time: '2:00 PM - 3:00 PM', subject: 'Physical Education', teacher: 'Mr. Verma', room: 'Ground' },
      ]
    },
    {
      day: 'Thursday',
      classes: [
        { time: '9:00 AM - 10:00 AM', subject: 'Biology', teacher: 'Dr. Gupta', room: 'Room 105' },
        { time: '10:15 AM - 11:15 AM', subject: 'Physics', teacher: 'Ms. Patel', room: 'Room 102' },
        { time: '11:30 AM - 12:30 PM', subject: 'History', teacher: 'Mrs. Reddy', room: 'Room 106' },
        { time: '2:00 PM - 3:00 PM', subject: 'English', teacher: 'Mr. Kumar', room: 'Room 103' },
      ]
    },
    {
      day: 'Friday',
      classes: [
        { time: '9:00 AM - 10:00 AM', subject: 'Mathematics', teacher: 'Mr. Sharma', room: 'Room 101' },
        { time: '10:15 AM - 11:15 AM', subject: 'Chemistry', teacher: 'Dr. Singh', room: 'Room 104' },
        { time: '11:30 AM - 12:30 PM', subject: 'Biology', teacher: 'Dr. Gupta', room: 'Room 105' },
        { time: '2:00 PM - 3:00 PM', subject: 'Computer Science', teacher: 'Mr. Joshi', room: 'Lab 1' },
      ]
    }
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">My Timetable</h1>
        <p className="text-gray-600 mt-1">View your weekly class schedule</p>
      </div>

      <div className="space-y-6">
        {timetable.map((day, dayIndex) => (
          <Card key={dayIndex}>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">{day.day}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {day.classes.map((cls, classIndex) => (
                <div key={classIndex} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center text-blue-600">
                      <Clock className="w-4 h-4 mr-1" />
                      <span className="text-sm font-medium">{cls.time}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-semibold text-gray-900">{cls.subject}</h3>
                    <div className="flex items-center text-gray-600 text-sm">
                      <User className="w-4 h-4 mr-1" />
                      {cls.teacher}
                    </div>
                    <div className="flex items-center text-gray-600 text-sm">
                      <MapPin className="w-4 h-4 mr-1" />
                      {cls.room}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default StudentTimetable;



